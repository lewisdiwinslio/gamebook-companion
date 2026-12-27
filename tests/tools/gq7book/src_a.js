const once = (k, ...s) => iff('!f:got_' + k, [flag('got_' + k), ...s], []);
/* dice of LIFE POINTS lost: n dice, times mult */
const HURT = (q, n, why, mult) => [roll(q, n, [], {k:'hurt', luck:false}), fn('lossK', {k:'hurt', why, mult:mult || 1})];
/* the four entrances of Grott's Tomb, from outside */
const ENT = (q, skip, back) => ch(q, ...[['The first entrance, at 7', 7], ['The second entrance, at 17', 17], ['The third entrance, at 22', 22], ['The fourth entrance, at 51', 51]].filter(o => !(skip || []).includes(o[1])), back === false ? null : ['Retrace your steps to 47', 47]);
/* swimming the flooded chamber between 59 and 89: 2-4 back where you were, 5-8 you drown, 9-12 across */
const SWIM = (here, to9) => fn('swim', {here:String(here), to:String(to9)});
const TEMPLE = (crab) => ch('The Fish Temple.', ['Draw back the curtain, at 99', 99], ['A closer look at the murals, at 114', 114], crab ? ['Examine the chest, at 133', 133] : null, ['Try swimming back', [SWIM(89, 59)]]);
const STATUE = ch('The Statue Chamber.', ['Turn the statue north, to 95', 95], ['Turn the statue south, to 102', 102], ['Turn the statue west, to 113', 113]);
const GALLERY = (extra) => ch('The gallery.', ['The portraits, at 21', 21], ['The graveyard scenes, at 27', 27], ['Search the right-hand wall, at 38', 38], ['Search the left-hand wall, at 50', 50], ['The dark archway, at 69', 69], ...(extra || []));
const FORK115 = ch('The fork.', ['North-west, to 123', 123], ['North-east, to 131', 131]);
const FORK119 = ch('The fork.', ['South-west, to 138', 138], ['South-east, to 144', 144]);
const FORK121 = ch('The fork.', ['North-west, to 156', 156], ['South-west, to 165', 165]);
const ODE = n => [flag('ode'), flag('ode' + n), note('Keep your Death Ode for when you meet Grott the Hoddle: read it aloud before any spells or combat.')];

/* Merlin's call (pages 1 and 2 of the book) */
def('start', note('GOLDRUSH! Merlin has a little job for you: collecting money. His summoning spell is not coming out right.'), ch('Have you adventured through The Castle of Darkness?', ['Yes: you have your Dragonskin jacket', [item('Dragonskin jacket'), fn('jacket'), to(1)]], ['No', 1]));
def(1, note('Merlin\u2019s house this time is a roc\u2019s egg.'), ch('About this money you\u2019re going to collect.', ['You need the rules: turn to 2', 2], ['You know how to conduct yourself in a GrailQuest: turn to 3', 3]));
def(2, note('The rules card: LIFE POINTS (two dice times four, best of three tries), combat (EJ hits on 4 for +5), magic, bribery, Friendly Reactions, healing, sleep and EXPERIENCE. Then on to 3.'), to(3));
def(3, note('Grott the Hoddle owes Merlin fifty gold pieces, plus interest: just about everything he has. Your pack is ready: axe, knife, blanket, lantern, bandages, rope, cooking utensils, six sacks, oil, saw, climbing spikes, tent, clothes, tinderbox, boots, waterbag and food. And PIP\u2019S COMBINED SPELL BOOK (page 179). 10% collector\u2019s fees.'),
  item('Axe', 'Knife', 'Blanket', 'Lantern', 'Bandages', 'Rope', 'Cooking utensils', 'Sacks (6)', 'Container of oil', 'Saw', 'Climbing spikes', 'Tent', 'Change of clothes', 'Tinderbox', 'Change of boots', 'Waterbag', 'Food rations'), to(4));
def(4, note('Out of the roc\u2019s egg, along the causeway to the mainland, Cornwall, near Tintagel. Merlin points to a grey stone tower at the end of a second promontory, gives you a map, and scampers back.'), ch('The tower.', ['Walk to the landward end of its promontory, at 47', 47], ['Consult the map first, at 26', 26]));
def(26, note('The map: the keep to the west is a false keep; north, Strangulation Forest; east, Doomglug Swamp; and Grott\u2019s tomb, clearly marked. Grott is dead?'), to(47));
def(47, ch('Landward of the promontory: the neat little road runs west to the keep.', ['West, to 13', 13], ['East, inland, to 56', 56], ['North, up the coast, to 65', 65], ['South, down the coast, to 36', 36]));
def(13, ch('Westwards for nearly an hour, and the keep no nearer.', ['Continue west, to 77', 77], ['Turn back, to 47', 47]));
def(77, ch('Three steps on and the keep has vanished, road and all.', ['Continue west, to 60', 60], ['Backtrack, to 47', 47]));
def(60, note('The end of the promontory, sea on three sides, and no keep at all.'), to(47));
def(56, note('Squelchy and tropical: Doomglug Swamp.'), roll('Roll one die', 1, [[1, 3, [to(19)]], [4, 6, [to(31)]]]));
def(19, die('You sink.'));
def(31, note('A lizard man, with a trilling call that brings others.'), roll('How many more come: one die', 1, [], {k:'lizN', luck:false}), fn('lizmen'));
def(65, ch('North, the road runs into a gloomy forest.', ['Continue north, to 9', 9], ['Retrace your steps, to 47', 47]));
def(9, ch('Strangulation Forest: writhing vines and fungus. A battered signpost east: Honeysuckle Cottage.', ['Return south, to 47', 47], ['Continue north, to 40', 40], ['The path to Honeysuckle Cottage, to 71', 71]));
def(40, die('A vine snakes round your neck, and tightens.'));
def(71, ch('Honeysuckle Cottage, in a sea of nettles.', ['Hack your way to the ruin: two dice of stings, times two', [...HURT('The nettles: two dice, times two', 2, 'the nettles', 2), to(83)]], ['Backtrack to 9', 9]));
def(83, once('gkey', item('golden key')), note('Under a table in the ruin: a gold-coloured key, very oddly designed.'), to(9));
def(36, note('The road twists and turns to a signpost: GROTT\u2019S TOMB, and a cliff face with four entrances: a dead-end passage, a gloomy passage to a door, an open chamber with sealed double doors, and a single door in the rock.'), ENT('Grott\u2019s Tomb.'));

/* the four entrances */
def(7, ch('The first passageway: a hollow sound in the east wall, a dead end, and a small lever.', ['Pull the lever, at 44', 44], ['Return to 36', 36]));
def(44, note('A stone slab seals the corridor behind you: utter darkness.'), ch('Limited options.', ['Run at the slab with your head, at 24', 24], ['Wait patiently to starve', [die('You starve in the dark.')]], ['Push the lever back, at 68', 68]));
def(24, lp(-15, 'the stone slab'), to(44));
def(68, roll('Push the lever back: two dice, and note them', 2, [], {k:'lv1', luck:false}), roll('Again: higher than the first and it works', 2, [], {k:'lv2', luck:false}), fn('higher', {a:'lv1', b:'lv2', y:'74', n:'86', tie:'n'}));
def(86, die('Nothing happens, and you are sealed in.'));
def(74, note('The slab slides back, and you are out in the sunlight before the four entrances again.'), ENT('Grott\u2019s Tomb.'));
def(17, note('A short gloomy passage north to a door: DEATH LURKS BEYOND THIS PORTAL.'), ch('The door.', ['Try the door, at 62', 62], ['Another entrance: the first, at 7', 7], ['The third, at 22', 22], ['The fourth, at 51', 51], ['Retrace your steps, to 47', 47]));
def(62, note('A skeleton behind the door: a wired-up frightener. A hexagonal chamber, double doors north.'), ch('The hexagonal chamber.', ['Open the double doors, at 6', 6], ['Search for secret passages, at 12', 12]));
def(52, ch('The hexagonal chamber of crunching bones, double doors north.', ['Open the double doors, at 6', 6], ['Search for secret passages, at 12', 12]));
def(6, ...HURT('A spear trap: two dice of LIFE POINTS', 2, 'the spear'), ch('Kersplattt!', ['Back to 62 to reconsider', 62], ['Another try at the double doors, at 20', 20]));
def(20, ...HURT('Another spear: two dice of LIFE POINTS', 2, 'the second spear'), ch('Kersplattt! (Oh, no!)', ['Back to 62', 62], ['(Gulp!) Another try at the double doors, at 32', 32]));
def(12, note('Three secret doors: tunnels south-west and south-east, and a corridor east.'), ch('Three ways.', ['The south-west tunnel, to 53', 53], ['The south-east tunnel, to 33', 33], ['The corridor east, to 18', 18]));
def(53, ch('A one-way door into a north-south passage: daylight south, a lever in the dead end north.', ['Pull the lever, at 44', 44], ['South, to the daylight, at 8', 8]));
def(8, note('Back outside, by the first entrance.'), ENT('Grott\u2019s Tomb.', [], false));
def(33, note('A one-way door into a chamber open to the south, double doors north.'), ch('The open chamber.', ['Another entrance: the first, at 7', 7], ['The second, at 17', 17], ['The fourth, at 51', 51], ['Retrace your steps, to 47', 47], ['Open the double doors with a flourish, at 80', 80]));
def(18, ch('The corridor east, then south, to impressive double doors.', ['Open them, at 25', 25], ['Return to 62', 62]));
def(25, note('A large chamber sloping outwards to the south; the doors behind you will not open again.'), to(16));
def(16, note('Back outside, by the fourth entrance.'), ENT('Grott\u2019s Tomb.', [], false));
def(22, note('Sealed double doors, and a parchment from Grott the Hoddle: these doors are sealed for your safety.'), ch('The sealed doors.', ['Another entrance: the first, at 7', 7], ['The second, at 17', 17], ['The fourth, at 51', 51], ['Retrace your steps, to 47', 47], ['Cut the rope with EJ and open the doors with a flourish, at 80', 80]));
def(80, lp(-20, 'the spear through the bellybutton'), note('\u2018I did warn you. Signed, Grott the Hoddle.\u2019'), ch('Out of this disastrous chamber.', ['The first entrance, at 7', 7], ['The second, at 17', 17], ['The fourth, at 51', 51], ['Retrace your steps, to 47', 47]));
def(51, ch('A single door with a gargoyle-head knocker.', ['Knock, at 11', 11], ['Try the handle, at 30', 30]));
def(11, note('\u2018Come in,\u2019 says the gargoyle head.'), ch('What a funny knocker!', ['Try the handle, at 30', 30], ['The first entrance, at 7', 7], ['The second, at 17', 17], ['The third, at 22', 22], ['Back to 47', 47]));
const DOORS30 = q => ch(q, ['The left-hand door, at 5', 5], ['The right-hand door, at 10', 10], ['Both doors at once, at 15', 15], ['Leave: the first entrance, at 7', 7], ['The second, at 17', 17], ['The third, at 22', 22], ['Retrace your steps to 47', 47]);
def(30, note('A large empty chamber, the walls sloping inwards to brass-bound double doors in the north wall.'), DOORS30('The double doors.'));
def(5, ...HURT('A pit! Two dice of LIFE POINTS', 2, 'the pit'), ch('Out of the pit, and the door has not opened.', ['The right-hand door, at 10', 10], ['Both doors at once, at 15', 15], ['Leave: the first entrance, at 7', 7], ['The second, at 17', 17], ['The third, at 22', 22], ['Retrace your steps to 47', 47]));
def(10, lp(-10, 'a Firefinger bolt on the door'), ch('The door stays shut.', ['The left-hand door, at 5', 5], ['Both doors at once, at 15', 15], ['Leave: the first entrance, at 7', 7], ['The second, at 17', 17], ['The third, at 22', 22], ['Retrace your steps to 47', 47]));
def(15, die('The roof falls in.'));

/* the hexagonal chamber's doors: the gallery */
def(32, note('The spring trap has run out of spears; the doors close behind you for ever. A long gallery: seven portraits, oil paintings of graveyards, a dark archway north. In the south-east corner, an old sack with half a bottle of Healing Potion (three doses).'), once('pot32', count('pot', 3)), GALLERY());
def(58, note('A long gallery: seven portraits on the right-hand wall, graveyards on the left, a dark archway north.'), GALLERY());
def(21, note('The portraits are Grott the Hoddle\u2019s ancestors: Fangthane the Terrible, Goodie Scratch, Boris Droopdongle, the Reverend Lancelot Bong, Langered Stopes the Third, Doomdark Moonshine, and Howling Aaron O\u2019Shaughnessey.'), to(32));
def(27, note('Graveyard scenes, with rhyming couplets: the grave of Scrat who ate his horse.'), to(32));
def(38, note('Behind the portrait of Doomdark Moonshine: a narrow corridor east.'), ch('The secret corridor.', ['Follow it, to 43', 43], ['Pick another option at 32', 32]));
def(50, note('A section of the left-hand wall slides back: a corridor west.'), ch('The corridor west.', ['Westward ho, to 67', 67], ['The portraits, at 21', 21], ['The graveyard scenes, at 27', 27], ['Search the right-hand wall, at 38', 38], ['The dark archway, at 69', 69]));
def(67, note('Due west for some distance.'), to(23));
def(69, note('The archway is dark even with your lantern held to it.'), ch('Walk through?', ['Walk through, at 48', 48], ['The portraits, at 21', 21], ['The graveyard scenes, at 27', 27], ['Search the right-hand wall, at 38', 38], ['Search the left-hand wall, at 50', 50]));
def(82, die('The archway, from this side: your atoms pull apart.'));
def(23, ch('A blue metal-lined room: a corridor west, a door in the east wall.', ['The western corridor, to 58', 58], ['The east door, at 43', 43], ['Search for secret doors, at 72', 72]));
def(72, note('A secret door in the middle of the south wall: a corridor south to a closed door.'), ch('The corridor south.', ['Open the door, at 46', 46], ['Back to 23', 23]));
def(46, note('The door is one-way and slams behind you: a corridor east-west.'), ch('The corridor.', ['West, to the door at 52', 52], ['East, then south, to the door at 25', 25]));
def(43, ch('An east-west corridor: stone steps down to the east, a door west.', ['Down the steps, to 28', 28], ['The western door, at 23', 23]));
def(28, note('A smell of rot, and gas!'), roll('The gas: 7 or more', 2, [[2, 6, [die('The gas gets you.')]], [7, 12, [ch('You stagger on.', ['Up to 43', 43], ['East along the corridor to the door, at 66', 66])]]]));
def(66, lp(-15, 'the gas in your lungs'), ch('Your troubles aren\u2019t over yet.', ['Up to 43', 43], ['Through the door, at 49', 49]));
def(49, note('A 10\u2019 \u00d7 10\u2019 chamber, a door east, an open grave in the floor, and two screaming green mummies.'),
  fight([1, 2].map(i => ({n:`Screaming Green Mummy ${i}`, lp:25, hit:5, id:'mummy' + i, scream:true})), {note:'25 LIFE POINTS each, hit on 5, dice damage only; a 12 from either is the dreaded scream, and you are dead.', win:37}));
def(37, once('salve37', count('salve', 5)), note('A jar of Healing Salve: five applications of 5 LIFE POINTS.'), ch('Onward.', ['Back past the gas, at 28', 28], ['Through the east door, sword in hand, to 29', 29]));
def(29, fight([1, 2].map(i => ({n:`zombie ${i}`, lp:25, hit:6, dmg:2, id:'zombie' + i, rot:true})), {note:'25 LIFE POINTS each, hit on 6, +2. A 12 from a zombie infects you with galloping rot: 3 LIFE POINTS every round and every section until you take a swig of Healing Potion (not during a fight).', win:34}));
def(34, note('A scrap of parchment: a Last Will on one side, doggerel on the other about a false trail.'), ch('Onward.', ['Retrace your steps past the gas, at 28', 28], ['Through the south door, sword in hand, to 41', 41]));
def(41, fight([1, 2].map(i => ({n:`vampire ${i}`, lp:22, hit:5, dmg:3, id:'vamp41_' + i, selfBite:true})), {note:'22 LIFE POINTS each, hit on 5, +3. A 12 from either makes you a vampire for a round: you bite yourself for 5 instead of attacking.', win:35}));
def(35, once('pot35', count('pot', 6)), once('skey', item('silver key')), note('A full bottle of bright red Healing Potion (six doses), and a silver key. The east door turns out to be unlocked.'), ch('Onward.', ['Retrace your steps past the gas, at 28', 28], ['Through the south door, sword in hand, to 55', 55]));
def(55, note('A large chamber of giant budgie perches: GROTT\u2019S TREASURE ROOM, KEEP OUT. And a dragon roosting on a perch.'),
  fight([{n:'dragon', lp:45, hit:4, dmg:3, id:'dragon55', fire10:true}], {note:'45 LIFE POINTS, strikes on 4, +3; a throw of 10 or more is fire, for +10.', win:39}));
def(39, flag('dragonskin'), note('You may skin the dragon for a dragonskin jacket (-5 on damage against you) in future adventures: tailoring takes too long for this one. The door north is locked.'),
  iff('has:silver key', [ch('The locked door.', ['The silver key, at 42', 42], ['Retrace your steps past the gas, at 28', 28], ['Throw P.L.O.P. on the lock', [{t:'cast', k:'plop', q:'Throw P.L.O.P. on the lock', y:[note('The lock clicks open.'), to(64)], n:[note('The lock holds.')], no:[]}, to(39)], ['spl:plop', 'rul:rPlop=a']])],
    [ch('The locked door.', ['Retrace your steps past the gas, at 28', 28], ['Throw P.L.O.P. on the lock', [{t:'cast', k:'plop', q:'Throw P.L.O.P. on the lock', y:[note('The lock clicks open.'), to(64)], n:[note('The lock holds.')], no:[]}, to(39)], ['spl:plop', 'rul:rPlop=a']])]));
def(42, note('The silver key turns (the other way).'), to(64));
def(64, note('A chamber stacked with treasure, and a solid gold wheelbarrow. Roll two dice ten times for its value in millions, plus 500,000 for the barrow.'), fn('haul'), ch('A half-hidden door west, a tunnel outside.', ['Trundle your wheelbarrow to Merlin, at 45', 45]));
def(45, note('Merlin bites a gold piece: chocolate, wrapped in foil! Jelly babies painted silver! Sugar crystals! Grott the Hoddle pulled the wool over your eyes. A silent thunderclap sends you back.'), fn('fakeLoot'), to(36));

/* 48: beyond the dark archway */
def(48, ch('A gloomy corridor north to a three-way fork.', ['North-west, to 54', 54], ['North-east, to 63', 63], ['North, to 73', 73], ['Back through the dark archway, at 82', 82]));
def(73, note('Bravely forward into a pit.'), ...HURT('The fall: one die', 1, 'the fall'), ...HURT('The spikes: two dice', 2, 'the spikes'), ...HURT('The poison on the spikes: two dice', 2, 'the poison'), note('Beyond the pit the corridor is a dead end.'), to(48));
def(54, note('A 30\u2019 \u00d7 30\u2019 chamber: doors west, east (northern end), and two in the south wall; a mound of black powder in the middle.'), ch('The square chamber.', ['Examine the mound, at 70', 70], ['The west door, to 57', 57], ['The east door, at 61', 61], ['The eastern south door, to 48', 48], ['The western south door, to 75', 75]));
def(70, note('Powdered insect corpses, millions of them.'), ch('The mound.', ['Search it, at 79', 79], ['The west door, to 57', 57], ['The east door, at 61', 61], ['The eastern south door, to 48', 48], ['The western south door, to 75', 75]));
def(79, die('A giant flypaper.'));
def(57, note('A corridor west to a second door.'), to(23));
def(61, ...HURT('A dummy door and a spear trap: two double dice rolls', 4, 'the spear'), to(54));
def(59, ch('A damp north-south corridor.', ['The chamber, at 76', 76], ['The door south, to 54', 54]));
def(76, note('A chamber full of water, a doorway directly opposite.'), ch('Swim?', ['Retrace your steps, to 59', 59], ['Swim for it', [fn('swim76')]]));
def(81, note('Round in circles, back where you started.'), fn('swim76'));
def(92, die('Glug ... glug ... glug.'));
def(107, note('Underwater steps to the door north: swollen and jammed solid.'), ch('The jammed door.', ['Try swimming back', [SWIM(107, 59)]], ['Break it down: two dice, then two higher', [roll('Your first throw: two dice', 2, [], {k:'dr1', luck:false}), roll('Your second throw: higher, and the door crashes back', 2, [], {k:'dr2', luck:false}), fn('higher', {a:'dr1', b:'dr2', y:'89', n:'107x'})]]));
def('107x', note('Too exhausted to move the door: you must try swimming back.'), SWIM(107, 59));
def(89, note('A huge colonnaded temple in eerie blue light: murals of worshippers and a fish-headed deity with a black rod; a gauze curtain at the north end, and a small closed wooden chest before it.'), iff('f:crabDead', [TEMPLE(false)], [TEMPLE(true)]));
def(114, note('In the murals, Fishbonce\u2019s rod sends a tidal wave over a terrified worshipper.'), to(89));
def(133, note('Gold, silver, seashells and pearls: 1,500 gold pieces of loot, and a crab guarding it.'), ch('The crab.', ['Tackle the crab, at 111', 111], ['Draw back the curtain, at 99', 99], ['A closer look at the murals, at 114', 114], ['Try swimming back', [SWIM(89, 59)]]));
def(111, fight([{n:'Crab', lp:33, hit:5, dmg:1, arm:4, id:'crab', crabP:true}], {note:'33 LIFE POINTS, nips on 5, +1, and its shell takes 4 off your damage. A 10 or more poisons you: 3 LIFE POINTS a round, and after the fight 3 a section, until you are dead or take three doses of Healing Potion.', win:[flag('crabDead'), gold(1500, 'the crab\u2019s hoard'), TEMPLE(false)]}));
def(99, iff('lk:fishface', [note('Behind the curtain: the slime that was Fishface.'), to(125)], []), note('Behind the curtain: the fish-headed creature, raising its black rod. A wave of blue-black light.'), roll('Hurl yourself aside: one die', 1, [[1, 3, [to(108)]], [4, 6, [to(118)]]]));
def(108, die('The wave of light drowns you.'));
def(118, note('\u2018This means war, Fishface!\u2019'), fight([{n:'Fishface', lp:50, hit:5, id:'fishface', rod9:true}], {note:'50 LIFE POINTS, strikes on 5 for dice damage only; but a 9 or more in the first three rounds is the rod, and drowns you outright.', win:125}));
def(125, once('rod', item('black rod')), note('Fishface melts into slime. The black rod: on 9 or more in the first three rounds of a fight, it drowns a human or humanoid enemy outright. Behind the curtain an altar: a coral statuette, FIN SQUANDRAGO, GOD OF COD, worth some 500 gold pieces.'),
  ch('The statuette.', ['Take it, at 135', 135, '!f:got_statuette'], ['Try swimming back', [SWIM(125, 59)]]));
def(135, lp(-15, 'the curse of the statuette'), once('statuette', item('coral statuette of Fin Squandrago'), gold(500, 'the statuette')), flag('gills'), note('Gills on your neck and a fin on your back: you cannot drown for the rest of this adventure.'), to(59));
def(94, note('A flash of magical lightning: a granite demon climbs off its pedestal.'), fight([{n:'granite demon', lp:35, hit:4, dmg:4, arm:3, id:'gdemon'}], {note:'35 LIFE POINTS, strikes on 4, +4; granite takes 3 off any damage you score.', win:104}));
def(104, note('Under where the statue stood: a trapdoor, and narrow steps down.'), ch('The trapdoor.', ['Descend the steps, to 120', 120], ['Back through the secret door to the Fish Temple: draw back the curtain, at 99', 99], ['A closer look at the murals, at 114', 114], ['Examine the chest, at 133', 133, '!f:crabDead'], ['Try swimming back', [SWIM(104, 59)]]));
def(120, note('A damp corridor due south; a broken door east into a looted storeroom.'), ch('The storeroom.', ['Search it, at 110', 110], ['Continue along the corridor, to 134', 134]));
def(110, note('Nothing but broken rubbish.'), to(134));
def(134, note('Blue-green mould spreads over the eastern wall; another looted storeroom west.'), ch('The mould corridor.', ['Search the storeroom, at 146', 146], ['Taste the mould, at 158', 158], ['Continue south, to 167', 167]));
def(146, note('Nothing but broken rubbish.'), to(167));
def(158, once('penicillin', flag('penicillin'), roll('The intelligent penicillin: two dice of LIFE POINTS back', 2, [], {heal:true, why:'the intelligent penicillin', luck:false})), note('From now on it restores two dice of LIFE POINTS at the end of every fight (not for falls, traps or other silliness).'), ch('Onward.', ['Search the junk room, at 146', 146], ['Continue south, to 167', 167]));
def(167, note('Another looted storeroom west.'), ch('The storeroom.', ['Search it, at 175', 175], ['Continue south, to 186', 186]));
def(175, once('ssword', item('silver sword')), note('A neat silver sword, tarnished. EJ is jealous.'), to(186));
def(186, note('Steps up to a trapdoor, which slams shut and vanishes behind you.'), to(48));

/* the lizards, the crawlspace and the gem */
def(63, note('Far along the north-east corridor, then east to a door: a lizard nearly four feet high at the shoulder.'), ch('The giant lizard.', ['Retrace your steps to 48', 48], ['Keep on the way you\u2019re going', [fight([{n:'giant lizard', lp:35, hit:6, dmg:2, id:'glizard', tongue:true, noHit:true}], {ghost:78, note:'35 LIFE POINTS, claws at +2 (no hit number is printed: see the ruling); its tongue on a throw of 3, 6, 9 or 12 holds you for a round.', win:78})]]));
def(78, note('The lizard\u2019s home, and four of his friends.'), fight([1, 2, 3, 4].map(i => ({n:`giant lizard ${i}`, lp:35, hit:6, dmg:2, id:'glizard' + i, tongue:true, noHit:true})), {ghost:84, note:'35 LIFE POINTS each, claws at +2; tongues on 3, 6, 9 or 12 hold you for a round.', win:84}));
def(84, note('Huge, bare, and full of giant lizard droppings; no doors but the one you came in by.'), ch('The lizard den.', ['Retrace your steps to 48', 48], ['Search the droppings, at 112', 112]));
def(112, once('pong', count('pong', 3)), note('You now smell so dreadful that in your next three fights your enemy takes 3 off any damage he scores.'), to(84));
def(96, note('A narrow crawlspace north, EJ going on about spiders: a dead end.'), to(84));
def(87, note('A secret block slides back: a diamond-shaped chamber, the north half behind tightly strung cables; on an altar beyond, a massive glittering gemstone.'), ch('The cables.', ['Squeeze through, at 103', 103], ['Cut through with EJ, at 130', 130], ['Return via the crawlspace to 84', 84]));
def(103, note('Stuck fast to the glued cables, and a giant spider walking along them.'), fight([{n:'giant spider', lp:55, hit:5, dmg:3, id:'spider', spider12:true}], {you:{hit:6, noWeapons:true, dmg:1}, note:'55 LIFE POINTS, tears +3 on 5. Stuck, you need 6 to hit and do only +1. A 12 from her paralyses you, and she eats your head.', win:124}));
def(130, note('EJ is stuck fast to the glued cables, and a giant spider walks along them.'), fight([{n:'giant spider', lp:55, hit:5, dmg:3, id:'spider', spider12:true}], {you:{hit:6, noWeapons:true}, note:'55 LIFE POINTS, tears +3 on 5. With EJ stuck you need 6 to hit, dice damage only. A 12 from her paralyses you, and she eats your head.', win:124}));
def(124, ch('The giant spider is dead; the gem is within reach. EJ wonders about curses.', ['Examine the altar and gem carefully, at 91', 91], ['Grab the gem and run, at 101', 101], ['Ignore it, and return via the crawlspace', 78]));
def(91, note('Moving pictures on the altar: an adventurer holding the gem, bitten by snakes and scorpions. And a poison needle in the cushion.'), ch('The gem.', ['Grab it and run, at 101', 101], ['Try to disarm the needle, at 98', 98], ['Ignore it, and return via the crawlspace', 78]));
def(101, fn('needle101'));
def(98, roll('The cunning of the needle\u2019s setter: two dice', 2, [], {k:'nd1', luck:false}), roll('Your own: two dice, higher disarms it', 2, [], {k:'nd2', luck:false}), fn('needle'));
def(116, note('Poisoned: 10 LIFE POINTS each time you enter a new section until you are dead or cured. Three doses of Healing Potion cure it, whatever the dice.'), fn('needlePoison'));
def(106, flag('immuneP'), flag('immuneF'), unflag('rot'), unflag('crabP'), unflag('needleP'), note('Mystical green energy: immune to poison (any in you is gone) and to magical fireballs for the rest of this adventure. Your skin is light green, with a Magnum-style moustache.'), to(84));
