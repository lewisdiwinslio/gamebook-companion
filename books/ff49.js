/* Keith P. Phillips, Siege of Sardath (Fighting Fantasy 49, Puffin, 1992). Sections 1 to 400.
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
const fight0 = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo','loseRowTo','winRowTo','lowFoeTo']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); return f; };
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
def(1, drop('Council Ring'), ch('Morn becomes a winged creature and reaches for you.', ['Draw your sword and fight him', 381], ['Dodge out of his way and run', 398]));
def(2, luck(225, 248));
def(3, ch('A long walkway in a huge cavern; a stairway climbs on slender pillars to a balcony.', ['Carry on along the walkway', 369], ['Climb the stairway to the balcony and look out', 135]));
def(4, lk(1, 'Roxsir’s thanks'), ch('Back on top of the mountain pass.', ['Go down the north-west side', 51], ['Go down the south-east side to the mountain path, then north-east towards the spire-shaped mountain', 323], ['Go down the south-east side, then south-west towards the river', 101]));
def(5, ch('A junction: a steep track north-west up to a mountain pass; the spire-shaped mountain far to the north-east.', ['North-west', 108], ['Carry on north-east', 323]));
def(6, end('dead', 'The Mirror Demon drags you into her dimension.'));
def(7, end('dead', 'The transformation potion wears off and the Guards attack.'));
def(8, to(332));
def(9, K('bowFight', {n:1, foes:[foe('Giant Wolf Spider', 8, 8)], win:[ch('A narrower, darker track runs south-east.', ['Go down the track', 192], ['Carry on north-east along the main trail', 394])]}));
def(10, K('race', {y:69, n:212, sk:7, q:'Roll for the Attack Strength of yourself and Morn (Skill 7): a draw, roll again'}));
def(11, flag('oval'), to(29));
def(12, to(349));
def(13, K('lairLuck', {y:[iff('f:dizzy', [], [flag('dizzy'), sk(-1, 'disorientated for some days')]), R6([[1, 2, 177], [3, 4, 324], [5, 6, 370]], 'Roll one die to see where you are')], n:[end('dead', 'You stagger off the walkway into the abyss.')]}));
def(14, end('dead', 'The transformation potion wears off among the elite Guards.'));
def(15, to(394));
def(16, ch('You have lost the Black Flyers.', ['Return to the road and follow it into Sardath', 293], ['Into the mountains, north', 175], ['Into the mountains, north-west', 104]));
def(17, K('bowShot', {k:'b17', q:'Fire an arrow at the Giant Eagle'}), to(89));
def(18, end('dead', 'The floor gives way into a pit hundreds of meters deep.'));
def(19, ch('A Giant Spider in the night.', ['Leap up and charge at it', 156], ['Draw your bow and fire an arrow', 219]));
def(20, to(293));
def(21, ch('The foot of the South Guard Mountains; darkness over Lake Sardmere.', ['Carry on north into the mountains', 104], ['Travel along the road towards Sardath', 293]));
def(22, iff('f:ghostHit', 44, 92));
def(23, ch('A huge Black Mammoth comes along the road.', ['Draw your bow and shoot at it', 319], ['Try to hide from it', 379], ['Draw your sword and stand your ground', 253]));
def(24, K('lairLuck', {two:1, y:124, n:395}));
def(25, ch('Morn carries you off over the village towards the River Sardath.', ['Do nothing', 373], ['Struggle against his grip', [K('race', {y:310, n:373, sk:7, add:-2, draw:'y', q:'Your Attack Strength against Morn’s (Skill 7, less 2 while he flies): a draw or better and you get free'})]]));
def(26, end('dead', 'Dark Elf bows bring you down from the sky.'));
def(27, ch('“What is the password?”', ['“Faegh”', 91], ['“Chaugh”', 199], ['“Elath”', 343]));
def(28, end('dead', 'The false Dwarf’s claw closes on your throat.'));
def(29, ch('Back at the junction; the warriors are still training to the left.', ['Straight ahead and down the stairway', 391], ['Right, then up the stairs to the balcony and look out', 135], ['Right, then on along the walkway to an archway in the cavern wall', 228]));
def(30, ch('Two Black Flyers at the stone door.', ['Shoot at them (two arrows, then the first comes at you)', [K('bowFight', {n:2, foes:[foe('First Black Flyer', 10, 5), foe('Second Black Flyer', 7, 7)], win:262})]], ['Charge at the first without your bow (a free blow: −2 to his Stamina)', [fight(foe('First Black Flyer', 10, 3), {win:[fight(foe('Second Black Flyer', 7, 7), {win:262})]})]], ['Charge at the second without your bow (a free blow: −2 to his Stamina)', [fight(foe('Second Black Flyer', 7, 5), {win:[fight(foe('First Black Flyer', 10, 5), {win:262})]})]]));
def(31, SK(103, [fight(foe('Elite Dark Elf', 9, 6), {win:103})], 'Roll two dice: equal to or less than your Skill and you kill him at once'));
def(32, ch('The trader offers a mystery potion as a free gift.', ['Agree to buy some of his potions', 105], ['Decline and go on', 130]));
def(33, iff('f:thyra', 80, [ch('A figure in a black robe stands before you.', ['Attack it', 259], ['Kneel before it', 315], ['Try to talk to it', 117])]));
def(34, to(332));
def(35, st(-1, 'walking all night'), K('day'), ch('A Dwarf trader offers you a lift to Sardath.', ['Accept', 220], ['Warn him to turn back', 266]));
def(36, ch('Lokimur asks whether you have come back to fight the Toa-Suo.', ['Say that you have', 74], ['Say you want to speak with him again', [note('He is far too busy. A guard escorts you down the south-east side of the pass to the mountain trail.'), ch('The mountain trail.', ['North-east towards the spire-shaped mountain', 323], ['South-west towards the river', 240])]]));
def(37, item('Fourteen-coiled Snake Ring'), drop('Seven-coiled Snake Ring'), flag('bistort'), to(99));
def(38, end('dead', 'The Sorcerer paralyses you.'));
def(39, K('lokiQ', {o:[['What has happened to Sardath', 97], ['Corianthus (if you know of him)', 181, 'f:cori'], ['The Black Flyers', 368], ['The Toa-Suo', 385]]}));
def(40, stDieS('crashing into the rowing boat'), to(291));
def(41, K('r2m1le', {y:213, n:386}));
def(42, ch('The laboratory and the great potion-making apparatus with three funnels.', ['Put magical components in the funnels and pull the lever', [K('pz', {to2:['317','190'], q:'Write the numbers of your components on the three funnels to make a three-figure number, and turn to that paragraph (if it makes no sense, turn to 190)'})], 'f:comps'], ['Back through the door into the Library', 166], ['Enter the tunnel', 102]));
def(43, fight(foe('Chthonian Trapper', 10, 14), {win:[lk(1, 'saving Fangnir'), ch('Fangnir trudges off east.', ['Travel west towards Sardath', 232], ['Turn north into the mountains', 357])]}));
def(44, K('ghost44'), to(92));
def(45, luck([to(82)], [end('dead', 'The Giant Pirate Spider’s poison paralyses you.')]));
def(46, to(308));
def(47, ch('The torrent comes down from a spire-shaped mountain.', ['Follow the stream towards the mountain', 182], ['Avoid it by turning north-west', 145]));
def(48, ch('A short corridor: an archway on the left, a door at the end.', ['Through the archway', 236], ['On along the corridor and through the door', 205]));
def(49, SK(320, [end('dead', 'The Giant Spitting Spider drops on you in its web.')], 'Roll two dice: equal to or less than your Skill and you escape the webs'));
def(50, end('fail', 'The Black Flyers have won the time their Sorcerer needed. You have failed.'));
def(51, ch('A blue-green lake among cliffs.', ['Round to the north side and climb the scree to the north pass', 285], ['A rough track to a bridge at the head of the stream', 224]));
def(52, item('Leather bundle'), note('You may examine the leather bundle at any time: the guide offers it among your choices.'), ch('The Slykk vanish into the reeds.', ['Sail on up the river', 397], ['Sail to the east bank and walk north into the forest', 267], ['Sail to the west bank and walk south-west into the marsh', 64]));
def(53, ch('Iulien carries you high over Lake Sardmere.', ['Do not try to escape', 351], ['Wrestle free of Iulien’s grip', [K('race3', {y:255, n:351, sk:7, add:-2})]]));
def(54, to(354));
def(55, ch('The Slykk tribe and its chief before you.', ['Back off into the Forest and head north', 267], ['Try to talk to the Slykk', 355]));
def(56, end('dead', 'The Dark Elves see through you.'));
def(57, ch('The ropes over the river are torn down.', ['Swing across on a tree creeper', 85], ['Carry on along the riverbank into the dark, pathless forest', 342]));
def(58, ch('The Sorcerer’s Personal Guard wants you on his list.', ['Let him turn to go', 31], ['Attack him', 250]));
def(59, ch('A track goes north-west up to a mountain pass.', ['North-west', 108], ['Carry on south-west', 240]));
def(60, K('beetle60'));
def(61, to(165));
def(62, item('Jailer’s keys'), note('If you are ever asked “What is it?”, the guide offers the jailer’s keys: they take you to the paragraph 10 higher.'), to(123));
def(63, item('Iron Keys'), ch('A corridor with doors left and right and one at the end.', ['The door on the left', 128], ['Straight on through the door at the end', 164], ['The door on the right', 109]));
def(64, K('herbs', {n:2}), to(332));
def(65, iff('f:human363', [unflag('human363'), to(328)], [flag('oval'), ch('The Dark Elf wants wine poured.', ['Pour a Love Potion into his goblet', [K('useLove'), to(176)], 'love'], ['Pour the Sleeping Draught into his goblet', [drop('Sleeping Draught'), to(311)], 'has:Sleeping Draught'], ['Just pour the wine', 11])]));
def(66, ch('The Giant Eagle will carry you.', ['To where the Black Flyers come from', 221], ['To Corianthus’s Castle', 141]));
def(67, ch('The Slykk chief points at the ground, then at you and himself.', ['Lay down your sword in the bottom of your boat and sail towards him', 52], ['Hold your sword before you in the salute for single combat', 147]));
def(68, flag('cori'), to(305));
def(69, to(249));
def(70, to(349));
def(71, iff('f:istu', 256, [ch('A heavy stone door with an iron knocker.', ['Knock the sequence you know', [K('pz', {to2:['27'], q:'Add up the numbers of the knocking sequence and turn to that paragraph'})], 'f:knock'], ['You do not know the sequence', 374])]));
def(72, ch('A landing-stage with rafts.', ['Punt the raft west', 326], ['Follow the track north-east', 5]));
def(73, K('herbs', {n:-1}), to(399));
def(74, ch('Roxsir asks where you will fight.', ['With the archers on the highest rampart', 158], ['With the boulder throwers on the lower rampart', 284], ['With the rampart axe warriors', 211]));
def(75, SK(303, 364, 'Roll two dice: equal to or less than your Skill'));
def(76, end('dead', 'The Dark Elves see through your disguise.'));
def(77, ch('Another walkway comes in from the left.', ['Go left', 146], ['Carry straight on', 358]));
def(78, fight(foe('Dark Elf', 8, 6), {win:[ch('A square grid of numbered tiles with one empty square.', ['Complete the puzzle: multiply your answer by 10 and turn to that paragraph', [K('pz', {to2:['200','304'], q:'Your answer multiplied by 10 (if the paragraph makes no sense, turn to 304)'})]], ['Leave it: through the door on your left into the Library', 166], ['Leave it: straight on through the unmarked door', 110])]}));
def(79, ch('“But what?”', ['The amulet’s magic hides even its presence', 239], ['Look panic-stricken: its power is waning', 121], ['His best option might be to attack your mind', 312]));
def(80, end('dead', 'Thyra’s wrath: heat and light.'));
def(81, K('day81'));
def(82, st(-1, 'a rough, cold night'), K('day'), K('bowFight', {n:1, foes:[foe('Giant Wolf Spider', 9, 8)], win:[ch('Darkness hangs over Lake Sardmere.', ['Carry on north into the mountains', 286], ['Travel along the road to Sardath', 293])]}));
def(83, end('dead', 'The Vampyric Mould makes you a Mould Zombie.'));
def(84, K('luckM', {y:165, n:[st(-4, 'the Mammoth’s spiked trunk'), to(165)]}));
def(85, SK(174, 210, 'Roll two dice: equal to or less than your Skill'));
def(86, end('dead', 'The Dark Elves’ spell makes each warrior fight like ten.'));
def(87, st(-1, 'landing in the water'), to(291));
def(88, K('bow88'));
def(89, st(-2, 'the Giant Eagle’s first swoop'), fight(foe('Giant Eagle', 8, 12), {loseRow:2, loseRowTo:339, win:[iff('f:runnel', 296, 388)], note:'If the Eagle wins two rounds in a row, turn to 339'}));
def(90, lk(-1, 'the darkness creeps inside you'), luck(67, 147));
def(91, ch('A narrow walkway across the bottomless cavern; a glimpse of the Dark Elf lair.', ['Force yourself to look at the lair', 24], ['Go along the walkway, eyes down', 288]));
def(92, ch('Khornu Wrych’s hoard: two goblets, a silver shield and a golden amulet.', ['Take the golden amulet', 235], ['Take the silver shield', 275], ['Drink from the silver goblet', 377], ['Drink from the golden goblet', 393]));
def(93, K('bowFight', {n:3, foes:[foe('Xanthic Horror', 6, 14)], win:[K('day'), K('dayIs', {d:'Highday', y:50, n:[ch('A runnel with a yellowish tint tumbles down a huge, isolated mountain to the west.', ['Follow the runnel', [flag('runnel'), to(318)]], ['Leap across it and carry on north', 119])]})]}));
def(94, K('pz', {to2:['329','309'], q:'Add 300 to the number of the Brain Slayer Amulet and turn to that paragraph'}));
def(95, luck(197, 258));
def(96, note('Mystery Potion X is thrown in place of an arrow: the guide offers it when you shoot.'), ret);
def(97, flag('cori'), K('lokiQ', {o:[['Thyra Migurn (if you know of her)', 39, 'f:thyra'], ['Corianthus', 181], ['The Black Flyers', 368], ['The Toa-Suo', 385]]}));
def(98, end('dead', 'The Dark Elf keeps you as his servant; you cannot escape.'));
def(99, ch('“To whom do you wish to speak?”', ['Add 30 to the number of your Snake Ring', [K('pz', {to2:['37','44'], q:'Add 30 to your Snake Ring’s number and turn to that paragraph'})], 'snake'], ['Liam Astromonius of Grimmund', 126], ['Colrhyn of the Forest of Night', 185], ['Sorrel of the Forest Wood Elves', 260], ['Ydys Tinner, Commander of Sardath’s Army', 327], ['Corianthus, the Storm Giant', 352, 'f:cori'], ['Speak to no one: move on', 166]));
def(100, end('dead', 'The Dark Elves see through you.'));
def(101, to(326));
def(102, ch('Footsteps from both ways at the junction.', ['Hide in the dark niche', 335], ['Stand and face the Dark Elves', 287]));
def(103, iff('f:human363', [unflag('human363'), to(328)], [ch('“Sit there,” by the door marked SAUCRIERE.', ['Add up the values of your rings and turn to that paragraph', [K('pz', {to2:['307','314'], q:'Add up the values of the rings you have and turn to that paragraph'})], 'rings'], ['You have no rings with values', 203])]));
def(104, ch('Night falls in the Freezeblood valley.', ['Press on through the night', 251], ['Camp by the small crag', 286]));
def(105, item('Mystery Potion X'), note('Mystery Potion X can be thrown in place of one arrow whenever you may fire your bow: the guide offers it then.'), to(263));
def(106, K('bowShot', {k:'b106', q:'Fire an arrow at Sorrel', y:272, n:204}));
def(107, st(-1, 'walking all night'), K('day'), to(357));
def(108, ch('Tracks lead into a small cave on the pass.', ['Follow the tracks into the cave', 252], ['Go down the north-west side of the pass', 133], ['Back down the south-east side, then north-east', 323], ['Back down the south-east side, then south-west', 240]));
def(109, ch('Dark Elf sorcerers chant in three groups of thirteen.', ['Hurl the Lightning Sphere at them', 233, 'has:Lightning Sphere'], ['Do not use it, or you have none', 191]));
def(110, iff('f:disguise', 100, [end('dead', 'The Dark Elf warriors attack.')]));
def(111, K('ghost111'));
def(112, ch('A junction on the walkway.', ['Go left', 193], ['Carry straight on', 358]));
def(113, to(399));
def(114, ch('The Vampyric Slime Mould crawls up your leg.', ['Use the Mystery Potion: add 220 to its number', [K('pz', {to2:['230'], q:'Add 220 to the Mystery Potion’s number and turn to that paragraph'})], 'has:Mystery Potion X'], ['Try to scrape it off', [K('mould114')]]));
def(115, st(1, 'a night’s rest'), K('day'), ch('Two Slykk gesture you north with a spear.', ['Comply and head north into the Forest', 267], ['Make a sign of friendship and say who you are', 125], ['Draw your bow and shoot at one of them', 88], ['Draw your sword and wait for them', 207]));
def(116, dz('mim', '1d6', 'Roll one die: the Mimic Stalactites that hit you (2 Stamina each)'), K('stK', {k:'mim', mul:2, why:'the Mimic Stalactites'}), iff('f:istu', 256, 374));
def(117, flag('thyra'), stDieS('Thyra’s lightning'), ch('Thyra demands that you kneel.', ['Kneel before her', 315], ['Refuse', 350]));
def(118, K('race', {y:212, n:25, sk:7, draw:'y', q:'Your Attack Strength against Morn’s (Skill 7): a draw or better and you twist free'}));
def(119, end('dead', 'The white-furred humanoids overwhelm you.'));
def(120, K('istu120'));
def(121, luck(173, 246));
def(122, ch('Night in the steepening valley.', ['Camp under the fallen boulders', 93], ['Press on north', 251]));
def(123, fight(foe('Young Dark Elf', 5, 4), {win:237}));
def(124, ch('The walkway meets another.', ['Go left', 358], ['Go right', 112]));
def(125, ch('“Arrark!” The Slykk charge again.', ['Flee north', 267], ['Draw your bow and loose an arrow at one of them', 138], ['Draw your sword and wait for them', 207]));
def(126, iff('has:Four-Leaf Clover', [iff('has:Council Ring', 151, 227)], 392));
def(127, ch('A lone sailor struggles against the storm.', ['Row out in the small boat to help him', 242], ['Wait and hope he makes it', 313]));
def(128, drop('Iron Keys'), to(109));
def(129, ch('A great power keeps you from the caged Giant.', ['Leave the oval building', 29], ['Edge round the Giant to the left', 238], ['Edge round the Giant to the right', 337]));
def(130, ch('The derelict harbor.', ['Travel north-east on the Grimway', 57], ['Take your boat and sail up the river', 269], ['Cross the river and head north-west through the forest', 325]));
def(131, K('ghostAdd', {n:1}), to(111));
def(132, lk(-1, 'killing the gorged Bloodweed'), ch('Another pair of amphibian eyes watches you.', ['Grab your bow and shoot an arrow at it', 90], ['Wait to see what it does', 294]));
def(133, end('dead', 'The Toa-Suo catch you on the scree.'));
def(134, to(15));
def(135, ch('The Dark Elves’ city in the immense cavern.', ['Through the archway behind you into the short tunnel', 281], ['Fly with the Pegasus Wings', 26, 'has:Pegasus Wings'], ['Down the left stairway to the walkway above the cavern floor', 160], ['Down the right stairway to the bottom', 389]));
def(136, ch('The door does not give.', ['Search for an opening mechanism', 75], ['Try saying a password', 2], ['Hit the door again', 321], ['Give up', 349]));
def(137, ch('Two black shapes land in the Forest to the west.', ['Sail over to the west bank and track them', 168], ['Settle straight down to sleep', [K('circleSet', {n:178}), to(19)]], ['Make a fire first', [K('circleSet', {n:178}), to(188)]]));
def(138, K('bowShot', {k:'b138', q:'Fire at the First Slykk (Skill 8, Stamina 2)', y:297, n:207, noLuck:0}));
def(139, item('Small Gargoyle'), to(354));
def(140, SK(34, 95, 'Roll two dice: equal to or less than your Skill'));
def(141, ch('Shouts from beneath a stone trapdoor; it starts to slide open.', ['Go to the edge and look over', 245], ['Wait until the noise dies down', 365]));
def(142, K('day'), K('dayIs', {d:'Highday', y:50, n:[ch('The army of Black Flyers leaves Sardath, flying north.', ['Follow them', 16], ['Continue south to the Fangthane Road and into Sardath', 293])]}));
def(143, to(390));
def(144, luck(65, 268));
def(145, ch('A path: north-east to the spire-shaped mountain, south-west the other way.', ['North-east', 323], ['South-west', 59]));
def(146, ch('This is the way you came in.', ['Force yourself to look at the city', 24], ['Walk back across the walkway, eyes down', 288]));
def(147, dz('sp', '1d6', 'Roll one die: the spears that strike you (2 Stamina each)'), K('stK', {k:'sp', mul:2, why:'the Slykk spears'}), SK(397, [end('dead', 'The Slykk upend your boat into the icy water.')], 'Roll two dice: equal to or less than your Skill and you keep the boat upright'));
def(148, fight(foe('Black Mammoth', 12, 15), {onRound:'mamCount', flee:{to:84, free:1, label:'Collapse and pretend to be dead'}, win:165}));
def(149, SK(18, 189, 'Roll two dice: equal to or less than your Skill'));
def(150, end('dead', 'Khornu Wrych’s Ghost will not let you escape.'));
def(151, iff('has:Brain Slayer Amulet', [flag('xx'), note('You scratch two X’s in front of the symbol on the Brain Slayer Amulet.')], [flag('xxNote'), note('Make a note: if you find a Brain Slayer Amulet, scratch two X’s in front of its symbol.')]), to(99));
def(152, to(104));
def(153, K('lairLuck', {y:[iff('f:dizzy', [], [flag('dizzy'), sk(-1, 'disorientated for some days')]), ret], n:[end('dead', 'You stagger off the walkway into the abyss.')]}));
def(154, ch('A lone sailor struggles against the storm.', ['Row out and help him', 41], ['Wait and hope he makes it', 313]));
def(155, K('morn155'));
def(156, lk(1, 'resolving the encounter so well'), K('circle'));
def(157, lk(1, 'Istu’s power'), flag('istu'), flag('istuSt', 15), note('Istu, the Veiled Guardian (Skill 12, Stamina 15), fights beside you in hand-to-hand combat: the guide rolls his blow each round. He takes no wounds but loses 3 Stamina for each fight he takes part in, and cannot be healed.'), ret);
def(158, iff('!f:noBow', [lk(1, 'an excellent day with your own bow')], [note('The Dwarfs lend you a smaller bow: −1 Skill when you use it.')]), to(322));
def(159, luck([stDieS('the Elves’ arrows'), ch('The Elves aim at less vulnerable parts.', ['Run', 204], ['Quickly draw your bow and shoot Sorrel', 106])], [end('dead', 'An arrow pierces your heart.')]));
def(160, ch('The stairway spirals down to the walkway.', ['Turn left, further into the city', 369], ['Turn right towards an archway in the cavern wall', 228]));
def(161, ch('“And how will you achieve that?”', ['Smile and say nothing', 366], ['Tell him you learned the secret of the amulet’s destruction in Khornu’s tomb', 270]));
def(162, ch('A narrow fenced path for slaves leads off to the right.', ['Go down the path', 280], ['Carry straight on', 237]));
def(163, to(150));
def(164, ch('A dormitory of sleeping Dark Elves.', ['Hurl the Lightning Sphere at them', 261, 'has:Lightning Sphere'], ['Tiptoe out: the door on the left', 109], ['Tiptoe out: the door on the right', 128]));
def(165, st(-1, 'trudging on in the darkness'), K('day'), ch('Black Flyers rise over the Freezeblood Wall.', ['Follow them into the mountains', 16], ['Carry on into Sardath', 293]));
def(166, ch('The vast Library.', ['Look at the book on the desk', 279], ['Read the sheet of paper', 375], ['Look at the dish of mercury', 99], ['Through the Laboratory door', 42], ['Through the Observatory door, then the door on your right into the Games Room', 78], ['Through the Observatory door, then the unmarked door on your left', 110]));
def(167, to(390));
def(168, ch('Two creatures like the impostor try to open a stone door in a mound.', ['Surprise attack with bow or sword', 30], ['Wait to see what will happen', 241]));
def(169, fight(foe('Dark Elf Noble', 7, 5), {win:[item('Three diamonds', 'S Key'), ch('A junction where the track turns right.', ['Carry on along the track', 237], ['Turn right towards a military camp', 362])]}));
def(170, iff('f:ghostHit', 44, 92));
def(171, K('herbs', {n:1}), K('day'), ch('The second rope-bridge.', ['Continue to follow the river', 20], ['Walk north-east along the trail', 9]));
def(172, luck([st(-2, 'the assassin’s dagger'), K('day'), K('dayIs', {d:'Highday', y:50, n:4})], [end('dead', 'The false Dwarf’s dagger.')]));
def(173, K('pz', {to2:['329','309'], q:'Add 300 to the number of the Brain Slayer Amulet and turn to that paragraph'}));
def(174, SK([], st(-2, 'falling badly'), 'Roll two dice: equal to or less than your Skill and you land without mishap'), to(332));
def(175, ch('Night in the steepening valley.', ['Camp under the fallen boulders', 93], ['Press on north', 251]));
def(176, item('Orc bone'), K('potRoll', {y:98, n:11}));
def(177, ch('Another junction on the walkway.', ['Go left', 13], ['Carry straight on', 324]));
def(178, st(1, 'a night’s rest'), K('day'), st(-4, 'the River Bloodweed'), ch('The River Bloodweed is now a dull red.', ['Pour the Mystery Potion over the Weed', 371, 'has:Mystery Potion X'], ['Hack at the Weed with your sword', 132], ['Reach back into the water and pull it off by hand', 201]));
def(179, end('dead', 'You become a Mould Zombie.'));
def(180, ch('You back out and close the door.', ['Go right through the archway', 236], ['Carry straight on', 348]));
def(181, flag('cori'), flag('harn'), K('lokiQ', {o:[['Thyra Migurn (if you know of her)', 39, 'f:thyra'], ['What has happened to Sardath', 97], ['The Black Flyers', 368], ['The Toa-Suo', 385]]}));
def(182, ch('The path ends abruptly fifty meters up.', ['Press on and find your own way up', 33], ['Go back down to the foot of the mountain', 298]));
def(183, K('ghostAdd', {n:1}), to(150));
def(184, ch('Only a small rowing boat will float.', ['Row across to Sardath', 345], ['Leave the town and head north into the mountains', 81]));
def(185, to(99));
def(186, gold(5), item('Council Ring', 'Component 1: Dried Chameleonite Blood', 'Component 2: Condensed Mist', 'Component 7: Pickled Shapechanger Brain'), flag('comps'), to(291));
def(187, st(-1, 'a fatiguing night'), K('day'), ch('Black Flyers over the Freezeblood Wall.', ['Follow them', 16], ['Carry on into Sardath', 293]));
def(188, lk(-1, 'leaving a fire unattended'), luck(19, 49));
def(189, end('dead', 'The floor gives way into a pit hundreds of meters deep.'));
def(190, to(42));
def(191, end('dead', 'The sorcerers’ black sphere engulfs you.'));
def(192, ch('A Mould Zombie lumbers towards you.', ['Run north-east', 15], ['Stand and fight it', [fight(foe('Mould Zombie', 6, 6), {rounds:2, after:114, win:179, note:'Two Attack Rounds only'})]]));
def(193, ch('A small landing: an archway ahead, a walkway to the right.', ['Straight on', 48], ['Turn right', 3]));
def(194, K('day'), ch('A Dwarf trader offers you a lift to Sardath.', ['Accept', 220], ['Warn him to turn back', 266]));
def(195, flag('cori'), to(81));
def(196, SK(381, [flag('noSword'), to(212)], 'Roll two dice: equal to or less than your Skill and you dodge his dive'));
def(197, item('Silver sword'), note('Sorrel’s silver sword is better than your own.'), unflag('noSword'), to(332));
def(198, iff('f:brassKey318', 66, 89));
def(199, ch('“The password, not your name!”', ['“Faegh”', 91], ['“Elath”', 343]));
def(200, item('Component 3: Lycanthrope Saliva'), flag('comps'), ch('The secret door closes again.', ['Through the door on your left into the Library', 166], ['Straight ahead through the unmarked door', 110]));
def(201, lk(1, 'freeing your boat without a fight'), ch('Another pair of amphibian eyes watches you.', ['Grab your bow and shoot an arrow at it', 90], ['Wait to see what it does', 294]));
def(202, luck([], [stDieS('Thyra’s plasma')]), to(298));
def(203, end('dead', 'The transformation potion wears off among the Guards.'));
def(204, end('dead', 'Sorrel orders the Elves to fire.'));
def(205, iff('f:human363', [unflag('human363'), to(328)], [ch('“Valethion, Chaugh.”', ['“Valethion”', 56], ['“Chaugh”', 359], ['“Thionel”', 180])]));
def(206, st(3, 'a comfortable night'), K('day'), K('dayIs', {d:'Highday', y:50, n:[st(2, 'resting on the raft'), ch('The barge can go no further.', ['Follow the tributary north', 122], ['Follow the river south towards Sardath', 142])]}));
def(207, K('slykk207'));
def(208, SK(223, 264, 'Roll two dice: equal to or less than your Skill'));
def(209, end('dead', 'The Sorcerer’s jet of darkness.'));
def(210, fight(foe('Strangle Weed', 8, 12, {noHit:1}), {onRound:'weedCrush', win:332, note:'It does not wound you in the usual way: it crushes 1 Stamina out of you every round'}));
def(211, fight([foe('First Toa-Suo', 6, 11), foe('Second Toa-Suo', 5, 12), foe('Third Toa-Suo', 7, 8)], {win:322, note:'One at a time; no room for your bow'}));
def(212, K('race', {y:[ch('You have the advantage.', ['Leap away, grab your sword and attack him', 381], ['Leap away and run', 398], ['Get him in a firm hold', 10])], n:118, sk:7, q:'Wrestling: your Attack Strength against Morn’s (Skill 7); a draw, roll again'}));
def(213, lk(1, 'saving Jonnan'), iff('has:Brass Key', 68, 305));
def(214, flag('ghostSeen'), note('If you ever want to make a run for the secret door, the guide offers it during the fight with the Ghost.'), to(316));
def(215, end('dead', 'Another coven’s black sphere engulfs you.'));
def(216, ch('The Storm Giant in a magical cage between two groups of Dark Elves.', ['Throw the Lightning Sphere between the two groups', 382, 'has:Lightning Sphere'], ['Leave', 29], ['Go up to the Storm Giant', 129], ['Walk round him to the left', 238], ['Walk round him to the right', 337]));
def(217, end('dead', 'The potion turns you into a creature of mist.'));
def(218, K('st2d', {why:'crashing through the trees'}), fight([foe('First Black Flyer', 10, 5), foe('Second Black Flyer', 7, 7)], {mode:'all', win:262, note:'Both at once'}));
def(219, K('bowShot', {k:'b219', q:'Fire an arrow at the Giant Spitting Spider (a hit is 2 off its Stamina later)', set:'spid2'}), SK(320, [end('dead', 'The Giant Spitting Spider drops on you.')], 'Roll two dice: equal to or less than your Skill and you break free of the webs'));
def(220, luck(341, 290));
def(221, ch('A narrow tunnel into the mountain beside the yellow stream.', ['Follow the tunnel', 116], ['Leave and carry on up the mountain', 388]));
def(222, ch('The Sorcerer thanks you for bringing him the amulet.', ['Tell him to go ahead and kill you if he wants the amulet', 79], ['Say you will destroy the amulet if he moves against you', 161], ['Say you will use the amulet against him', 383]));
def(223, item('Red Gem'), ch('Lokimur gives you a Red Gem.', ['Say only that you are an adventurer seeking help against the Black Flyers', 306], ['Give your name and say you come from Grimmund on the Council’s orders', 331]));
def(224, ch('A runnel with a yellowish tint tumbles down a huge, isolated mountain to the west.', ['Follow the runnel up the mountain', [flag('runnel'), to(318)]], ['Leap across it and follow the track south', 276]));
def(225, flag('krystal'), ch('“Give the Sign of Summoning, and enter.”', ['Search for an opening mechanism', 75], ['Smash the door with your sword', 136], ['Give up', 349]));
def(226, flag('thyraSword', 4), note('Your sword now blazes with lightning against Black Flyers and Dark Elves: each hit does 3 Stamina, for four such battles.'), ch('“Kneel, or behold my true form.”', ['Kneel before her', 315], ['Refuse', 350]));
def(227, to(99));
def(228, ch('A small platform: an archway to the right, a stairway down to the left.', ['Go right', 48], ['Go left', 302]));
def(229, end('dead', 'A flight of Black Flyers arrives.'));
def(230, drop('Mystery Potion X'), K('herbs', {n:-1}), flag('colrhyn'), ch('Colrhyn, freed from the Mould, needs rest.', ['Press him for information', 384], ['Let him sleep and go north-west up the trail', 15]));
def(231, ch('Liam warns of a dangerous ritual.', ['Insist on witnessing it', 143], ['Let him enter his spell chamber alone', 167]));
def(232, to(293));
def(233, iff('has:Iron Keys', 215, [iff('f:amuletOn', 222, 38)]));
def(234, iff('f:slyk2', [unflag('slyk2'), fight(foe('Second Slykk', 6, 3), {win:267})], [fight(foe('Second Slykk', 6, 5), {win:267})]));
def(235, item('Brain Slayer Amulet'), flag('amuletOn'), sk(-2, 'the heavy Brain Slayer Amulet', {temp:1}), note('The amulet bears the symbol “IX” on its back. While you wear it you have −2 Skill; you may take it off or put it back on at any time out of a fight (the guide offers this among your choices).'), iff('f:xxNote', [flag('xx'), note('You scratch two X’s in front of the symbol, as Liam told you.')], []), to(92));
def(236, to(135));
def(237, ch('Arneggur Thugfist wants a set of keys from the slavers’ camp.', ['Hand him the jailer’s keys (“What is it?”: add 10)', 247, 'has:Jailer’s keys'], ['You have already been to the slavers’ camp', 295, 'f:slavers'], ['Go to the slavers’ camp', 362]));
def(238, iff('f:human363', [unflag('human363'), to(328)], [flag('oval'), ch('“Would you like to come in for dinner?”', ['Accept and go through the archway', 396], ['Move away towards the diners', 65], ['Move away towards the ritual', 337])]));
def(239, end('dead', 'The Sorcerer’s jet of darkness.'));
def(240, ch('A landing-stage with a barge that will bear your weight.', ['Embark and punt down the river', 347], ['Make camp and sail tomorrow', 206]));
def(241, ch('The Black Flyers are blown to pieces; the tomb door is untouched.', ['Try a password', 2], ['Search for an opening mechanism', 75], ['Break down the door with your sword', 136, '!f:noSword']));
def(242, K('r2m3le', {y:334, n:386}));
def(243, ret);
def(244, K('day'), K('dayIs', {d:'Highday', y:50, n:4}));
def(245, iff('has:Rope', [], [stDieS('the ten-meter drop')]), ch('The observatory.', ['The door on your left, marked “Games Room”', 78], ['The door in front of you, marked “Library”', 166], ['The unmarked door on your right', 110]));
def(246, ch('“It is just an absorber, a conduit for the power of others.”', ['Look confident: he is right, you should have known better', 94], ['Keep looking nervous and say nothing', 209]));
def(247, lk(1, 'freeing the Dwarfs'), drop('Jailer’s keys'), item('Ring of Three Centuries'), flag('ring300'), to(280));
def(248, ch('Nothing happens.', ['Guess again', 2], ['Search for an opening mechanism', 75], ['Smash the door with your sword', 136, '!f:noSword'], ['Give up', 349]));
def(249, unflag('noBow'), gold(5), item('Council Ring', 'Component 1: Dried Chameleonite Blood', 'Component 2: Condensed Mist', 'Component 7: Pickled Shapechanger Brain'), flag('comps'), to(291));
def(250, fight(foe('Elite Dark Elf', 10, 8, {de:1}), {win:103}));
def(251, end('dead', 'The Black Flyers swoop down on you in the night.'));
def(252, item('Lantern'), ch('Three tunnels beyond the pool.', ['The left-hand one', 149], ['The middle one', 208], ['The right-hand one', 292]));
def(253, fight(foe('Black Mammoth', 12, 15), {onRound:'mamCount', flee:{to:84, free:1, label:'Collapse and pretend to be dead'}, win:165}));
def(254, K('beetle254'));
def(255, end('dead', 'The Black Flyers slash at you in the icy lake.'));
def(256, K('istu256'));
def(257, ch('The top of the pass.', ['Back into the Dwarf mine', 36], ['On north-west down the other side', 133]));
def(258, end('dead', 'The Death Dripper’s poison.'));
def(259, flag('thyra'), fight(foe('Thyra Migurn', 10, 12), {flee:{to:315, free:1, label:'Yield to her'}, win:226}));
def(260, to(99));
def(261, to(109));
def(262, ch('The tomb door: Khornu Wych’s warning.', ['Try a password', 2], ['Search for an opening mechanism', 75], ['Break down the door with your sword', 136, '!f:noSword']));
def(263, K('shop263'), to(130));
def(264, st(-2, 'the spores in your lungs'), item('Red Gem'), ch('Lokimur gives you a Red Gem.', ['Say only that you are an adventurer seeking help against the Black Flyers', 306], ['Give your name and say you come from Grimmund on the Council’s orders', 331]));
def(265, K('day265'));
def(266, lk(1, 'Fangnir’s thanks'), item('Fangnir’s Encyclopaedia'), note('Fangnir’s Encyclopaedia of Subterranean Flora: you may read its page “Dangerous Fungi” at any time (the guide offers it among your choices).'), ch('On foot again.', ['North into the mountains', 357], ['West towards Sardath', 232]));
def(267, K('herbs', {n:2}), to(192));
def(268, end('dead', 'The Dark Elves drain your life force through the torch.'));
def(269, ch('The rope-bridge is torn down.', ['Manoeuvre round it', 137], ['Land on the west bank and walk the forest trail north-west', 8], ['Land on the east bank and walk north-east beside the river', 342]));
def(270, end('dead', 'The Sorcerer’s jet of darkness.'));
def(271, unflag('noBow'), to(291));
def(272, item('Seven-coiled Snake Ring'), flag('snake'), ch('Two black shapes fly south-west and land east of the village.', ['Track them yourself', 168], ['Stay in Ash Cleeve for the night', 360]));
def(273, ch('The Obligaths sniff your clothes but will not let you through.', ['Push past them', 378], ['Feed them some Herbs', 73, 'n:herbs>=1'], ['Beat your way through with your sword', 333]));
def(274, ch('The Toa-Suo attack again.', ['Stay and help the Dwarfs', 74], ['Your mission is too urgent: leave', [note('A guard escorts you through the fungus tunnel and down the south-east side of the pass.'), ch('The main path.', ['North-east towards the spire-shaped mountain', 323], ['South-west towards the river', 240])]]));
def(275, iff('f:istu', 120, [fight(foe('Mirror Demon', 8, 10), {loseRow:1, loseRowTo:6, win:70, note:'If she wins an Attack Round, turn to 6'})]));
def(276, K('day'), K('dayIs', {d:'Highday', y:50, n:[ch('The Black Flyers leave Sardath, flying north.', ['Go after them', 16], ['Carry on south to the Fangthane Road and into Sardath', 293])]}));
def(277, flag('knock'), note('The new knocking sequence: six, one, five, seven, eight.'), to(71));
def(278, ch('Six carved ivory squares: a puzzle.', ['You have solved it: turn to the paragraph it shows', [K('pz', {to2:['157'], q:'The paragraph your solved puzzle shows'})]], ['Put them away for now', [ret]]));
def(279, to(166));
def(280, ch('A junction on the moss-slick walkway.', ['Go right', 370], ['Carry straight on', 177]));
def(281, ch('A corridor: a door to the left, an archway to the right.', ['Left through the door', 205], ['Right through the archway', 348]));
def(282, luck([], [stDieS('Thyra’s lightning')]), item('Lightning Sphere'), to(298));
def(283, K('beetleFight'));
def(284, fight(foe('Toa-Suo', 6, 9), {win:[st(-4, 'terrible exhaustion'), to(322)]}));
def(285, end('dead', 'A whole tribe of Toa-Suo rises from the snow.'));
def(286, K('day'), K('dayIs', {d:'Highday', y:50, n:318}));
def(287, iff('f:disguise', 277, [end('dead', 'More Dark Elf warriors arrive.')]));
def(288, flag('lair288'), note('If you ever change your mind and decide to look at your surroundings, the guide offers it on the walkways.'), ch('The walkway meets another.', ['Go left', 358], ['Go right', 112]));
def(289, item('Brain Slayer Amulet'), iff('f:xxNote', [flag('xx'), note('You scratch two X’s in front of its symbol, as Liam told you.')], []), ch('The amulet is big and heavy (−2 Skill while you wear it).', ['Put it on', [flag('amuletOn'), sk(-2, 'the heavy amulet', {temp:1})]], ['Keep it in your pack', []]), ch('Khornu’s body crumbles.', ['Escape from the crypt before it finishes', 12], ['Stay', [SK(214, 316, 'Roll two dice: equal to or less than your Skill')]]));
def(290, ch('The Chthonian Trapper drags Fangnir into its mouth.', ['Leap up to fight it', 43], ['Leave the Dwarf to his fate', 376]));
def(291, unflag('noBow'), st(6, 'Grissa’s Healer'), K('day'), item('Four-Leaf Clover'), ch('Grissa sees you off.', ['Visit the town astrologer', 231], ['Leave Grimmund', 390]));
def(292, ch('Back at the bottom of the mine shaft.', ['Retrace your steps to the pool and the three tunnels', 252], ['Haul yourself up and go down the north-west side of the pass', 133], ['Go down the south-east side, then north-east', 323], ['Go down the south-east side, then south-west', 240]));
def(293, K('dayIs3', {m:{Fireday:127, Earthday:154}, n:184}));
def(294, to(67));
def(295, to(280));
def(296, ch('A narrow tunnel beside the yellow stream.', ['Follow the tunnel', 116], ['Keep on walking up the mountain', 388]));
def(297, ch('The second Slykk stops dead.', ['Nock another arrow and point it at him', 380, '!f:noBow'], ['Sling your bow and draw your sword', 234]));
def(298, ch('A track north-west up to a mountain pass.', ['Carry on south-west', 240], ['North-west up to the pass', [iff('has:Red Gem', 257, 108)]]));
def(299, stDieS('the fall'), fight(foe('Black Flyer', 7, 7), {win:262}));
def(300, end('dead', 'The transformation potion wears off among the elite Guards.'));
def(301, R6([[1, 2, 35], [3, 4, 107], [5, 6, 187]], 'Roll one die: where you wander in the night'));
def(302, ch('Another walkway at the foot of the stairway.', ['Go right', 77], ['Go left', 358]));
def(303, ch('The door should slide left but will not budge.', ['Strike it with your sword', 136, '!f:noSword'], ['Try saying a password', 2], ['Give up', 349]));
def(304, ch('The puzzle table crumbles to dust.', ['Through the door on your left into the Library', 166], ['Straight on through the unmarked door', 110]));
def(305, to(81));
def(306, to(274));
def(307, end('dead', 'The transformation potion wears off among the elite Guards.'));
def(308, K('herbsUse'), ch('A sword glints in the roots of a strange shrub.', ['Try to get the sword out', 140], ['Leave it and carry on north-west', 332]));
def(309, end('dead', 'The Sorcerer’s jet of darkness.'));
def(310, luck(87, 40));
def(311, gold(14), item('S Key'), to(29));
def(312, end('dead', 'The Sorcerer’s jet of darkness.'));
def(313, ch('The sailor is lost.', ['Row all the way across in the boat', 345], ['Leave Sardath and head north into the mountains', 81]));
def(314, fight(foe('Elite Dark Elf', 10, 8, {de:1}), {win:[iff('has:S Key', 63, 86)]}));
def(315, flag('thyra'), ch('“Who are you and what do you want with Thyra Migurn?”', ['Apologize and leave at once', 298], ['Ask whether any Dwarfs are left alive in the mountains', 202], ['Ask whether she knows where the Black Flyers come from', 282]));
def(316, iff('silver', 111, 163));
def(317, flag('disguise'), note('You are now one of them: whenever you come to the words “because you are human”, the guide takes you to the paragraph 10 lower instead.'), to(166));
def(318, ch('A Giant Eagle flies straight towards you.', ['Show it you are friendly: hold up the Brass Key', [flag('brassKey318'), to(198)], 'has:Brass Key'], ['Show it you are friendly in some other way', 198], ['Draw your bow and shoot at it', 17, '!f:noBow'], ['Draw your sword and attack it as it lands', 89]));
def(319, K('bowShot', {k:'b319', q:'Fire an arrow at the Black Mammoth', set:'mam2'}), K('luckAdd', {add:2, y:[iff('f:mam2', [fight(foe('Black Mammoth', 12, 13), {onRound:'mamCount', flee:{to:84, free:1, label:'Collapse and pretend to be dead'}, win:165})], 253)], n:229, q:'Test your Luck, adding 2 to the roll if your arrow hit'}));
def(320, iff('f:spid2', [unflag('spid2'), fight(foe('Giant Spitting Spider', 9, 4), {downAt:2, win:[K('circle')]})], [fight(foe('Giant Spitting Spider', 9, 6), {downAt:2, win:[K('circle')]})]));
def(321, ch('The door still does not give.', ['Search for an opening mechanism', 75], ['Try saying a password', 2], ['Hit the door again', 387], ['Give up', 349]));
def(322, ch('Night in the Dwarf mine.', ['Volunteer to take a watch', 344], ['Settle straight down to sleep', 28]));
def(323, ch('The path up the spire-shaped mountain ends abruptly.', ['Press on and find your own way up', 33], ['Go back down to the foot of the mountain', 298]));
def(324, iff('f:human363', [unflag('human363'), to(328)], [ch('“It’s Lord Chaugh, isn’t it? I’ll just see if your name is on the list.”', ['Let him turn to go', 31], ['Ask him why he has to check', 58], ['Attack him', 250])]));
def(325, ch('A Giant Stag Beetle charges through the trees.', ['Dodge out of its way', 60], ['Shoot at it', 254, '!f:noBow'], ['Fight it with your sword', 283]));
def(326, st(2, 'resting on the raft'), ch('The barge can go no further.', ['Follow the tributary north', 122], ['Follow the river south towards Sardath', 142]));
def(327, to(99));
def(328, end('dead', 'The Dark Elf screams “Human!” and the whole city pursues you.'));
def(329, to(400));
def(330, luck(299, 218));
def(331, K('lokiQ', {first:1}));
def(332, ch('Sorrel and the Elves raise their bows: “Impostor!”', ['Shoot Sorrel', 106, '!f:noBow'], ['Try to prove who you are', 159], ['Turn and run', 204]));
def(333, flag('noSword'), note('You have lost your sword: −2 to your Attack Strength until you find another weapon.'), to(399));
def(334, lk(1, 'saving Neya'), iff('has:Brass Key', 195, 372));
def(335, to(71));
def(336, iff('silver', 111, 163));
def(337, iff('f:human363', [unflag('human363'), to(328)], [flag('oval'), ch('“Take this torch and stand in the center of the diagram.”', ['Do as you are asked', 268], ['Make some excuse', 144])]));
def(338, to(391));
def(339, end('dead', 'The Giant Eagle drops you onto the rocks.'));
def(340, flag('noSword'), R6([[1, 2, 271], [3, 6, 212]], 'Roll one die: 3 to 6 and you bring Morn down'));
def(341, lk(1, 'saving Fangnir'), ch('Fangnir trudges back towards Fangthane.', ['Carry on west towards Sardath', 232], ['Turn north into the mountains', 357]));
def(342, K('herbs', {n:2}), ch('Two black shapes land beyond the river.', ['Settle straight down to sleep', [K('circleSet', {n:115}), to(19)]], ['Make a fire first', [K('circleSet', {n:115}), to(188)]]));
def(343, end('dead', 'The invisible Demon guardian tears you apart.'));
def(344, st(1, 'a short sleep'), ch('A refugee Dwarf is hauled up the cliff.', ['Challenge the Dwarf', 172], ['Whisper your suspicions to the nearest guard', 244]));
def(345, ch('The storm grows worse with every meter.', ['Press on', 386], ['Turn back', 265]));
def(346, luck([st(2, 'a night’s rest'), K('day'), ch('The second rope-bridge.', ['Carry on along the trail', 9], ['Follow the river', 20])], [end('dead', 'The Giant Pirate Spider’s poison.')]));
def(347, end('dead', 'Black Flyers find you asleep on the barge.'));
def(348, ch('Back in the bottomless cavern.', ['Go left', 3], ['Straight on', 302]));
def(349, st(1, 'a night’s rest'), K('day'), st(2, 'a second night'), K('day'), ch('The second rope-bridge.', ['Continue along the trail', 9], ['Follow the river', 20]));
def(350, end('dead', 'The fury of Thyra Migurn.'));
def(351, end('dead', 'Iulien carries you to a castle full of Dark Elves.'));
def(352, to(99));
def(353, ch('A narrow walkway across the bottomless cavern.', ['Force yourself to look at the lair', 24], ['Go along the walkway, eyes down', 288]));
def(354, iff('has:Small Gargoyle', 162, 76));
def(355, item('Leather bundle'), note('You may examine the leather bundle at any time: the guide offers it among your choices.'), ch('The Slykk vanish into the reeds.', ['Sail on up the river', 397], ['Sail to the east bank and walk north into the forest', 267], ['Sail to the west bank and walk south-west into the marsh', 64]));
def(356, K('mist356'), to(130));
def(357, ch('A rocky ridge across the Sardath forces a detour.', ['Go west', 72], ['Go east', 47]));
def(358, K('lairLuck', {y:[iff('f:dizzy', [], [flag('dizzy'), sk(-1, 'disorientated for some days')]), R6([[1, 2, 77], [3, 4, 112], [5, 6, 146]], 'Roll one die to see where you are')], n:[end('dead', 'You pitch over the side of the walkway.')]}));
def(359, end('dead', 'The Dark Elves see through you.'));
def(360, st(2, 'a night in the guard house'), K('day'), K('arrows', {full:1}), K('herbs', {n:3}), ch('Bistort suggests you search northwards.', ['North-west on the Elf-path', 45], ['North through the Forest', 21], ['North-east along the other Elf-path', 346]));
def(361, to(20));
def(362, flag('slavers'), iff('has:Orc bone', [ch('Two chained Obligaths guard the track.', ['Give them the Orc bone', [drop('Orc bone'), to(113)]], ['Keep it', 273])], 273));
def(363, flag('human363'), note('The first time a Dark Elf speaks to you in their lair, the guide takes you to 328.'), ch('A narrow walkway across the bottomless cavern.', ['Force yourself to look at the lair', 24], ['Go along the walkway, eyes down', 288]));
def(364, ch('You find nothing.', ['Strike the door with your sword', 136, '!f:noSword'], ['Try saying a password', 2], ['Give up', 349]));
def(365, iff('has:Rope', [], [stDieS('the ten-meter jump')]), ch('The observatory.', ['The door on your left, marked “Games Room”', 78], ['The door in front of you, marked “Library”', 166], ['The unmarked door on your right', 110]));
def(366, ch('“Is it possible that Khornu Wych had even more secrets?”', ['Say you found instructions that give the amulet self-destructive power', 239], ['Stand impassive, then tell him he should try a physical attack', 312], ['Look panic-stricken: its power is waning', 121]));
def(367, item('Pegasus Wings'), note('You can grow Pegasus Wings at will.'), to(42));
def(368, item('Crystal ball'), note('Lokimur’s crystal ball: whenever you look at the Dark Elf lair and must Test your Luck, the guide counts you Lucky without any loss of Luck.'), K('lokiQ', {}));
def(369, iff('f:oval', 338, [ch('A junction: Dark Elf warriors training ahead.', ['Left up the stairway to the huge oval building', 216], ['Right down the stairway to the cavern floor', 391])]));
def(370, K('lairLuck', {y:[iff('f:dizzy', [], [flag('dizzy'), sk(-1, 'disorientated for some days')]), R6([[1, 2, 13], [3, 4, 177], [5, 6, 324]], 'Roll one die to see where you are')], n:[end('dead', 'You fall sideways off the walkway.')]}));
def(371, drop('Mystery Potion X'), lk(-1, 'killing the gorged Bloodweed'), ch('Another pair of amphibian eyes watches you.', ['Grab your bow and shoot an arrow at it', 90], ['Wait to see what it does', 294]));
def(372, item('Brass Key'), flag('cori'), to(81));
def(373, lk(-2, 'having partly failed already'), ch('Two black figures spiral down below you.', ['Do nothing', 53], ['Break free and drop onto one of them', [K('race', {y:330, n:53, sk:7, add:-2, draw:'y', q:'Your Attack Strength against Iulien’s (Skill 7, less 2): a draw or better and you tear free'})]]));
def(374, end('dead', 'The invisible Demon guardian.'));
def(375, to(166));
def(376, lk(-1, 'letting the Dwarf die'), ch('Fangnir is gone.', ['Go west towards Sardath', 232], ['Turn north into the mountains', 357]));
def(377, {t:'restore', a:['sk', 'st']}, K('skInit', {n:1, max:12}), to(92));
def(378, fight([foe('First Obligath', 10, 5), foe('Second Obligath', 11, 4)], {mode:'all', win:399, note:'Both attack together'}));
def(379, SK(61, 148, 'Roll two dice: equal to or less than your Skill'));
def(380, ch('The Slykk stares at you apprehensively.', ['Hold your fire', 55], ['Shoot him', [K('bowShot', {k:'b380', q:'Fire at the Second Slykk', set:'slyk2'}), to(234)]]));
def(381, K('morn381f'));
def(382, to(29));
def(383, end('dead', 'The Sorcerer’s jet of darkness.'));
def(384, item('Brass Key', 'Rope'), K('herbs', {n:4}), K('arrows', {full:1}), unflag('noSword'), lk(1, 'feeling better prepared'), to(15));
def(385, K('lokiQ', {}));
def(386, end('fail', 'The boat flips over in the storm and you go under. You have failed.'));
def(387, ch('Khornu Wych’s mummified body wears a large golden amulet.', ['Reach into the sarcophagus and take it', 289], ['Leave', 12]));
def(388, end('dead', 'A flight of Black Flyers swoops down on you on the mountainside.'));
def(389, iff('f:human363', [unflag('human363'), to(328)], [ch('A Dark Elf in yellow pushes past you on the stairway.', ['Reach out an arm to stop him', 169], ['Let him go past: carry on along the track', 237], ['Let him go past: turn right towards a military camp', 362])]));
def(390, ch('A trader’s wagon rattles towards you.', ['Try a surprise attack on him', 356], ['Say you are not really interested in buying potions', 32], ['Ask him what he has and how much it costs', 263]));
def(391, iff('f:human363', [unflag('human363'), to(328)], [ch('A Dark Elf artisan with a bundle in sackcloth demands to know why he must speak Allansian.', ['Apologize to him', 54], ['Pretend to be angry and threaten him with your sword', 139])]));
def(392, to(99));
def(393, stDieS('the Red Dragon’s blood'), to(92));
def(394, ch('Night falls at the road.', ['Make camp by the side of the road', 194], ['Press on along the Fangthane Road towards Sardath', 23], ['Press on north into the mountains', 301]));
def(395, K('lairLuck', {y:[sk(-1, 'disorientated for days'), flag('lair288'), ch('The walkway meets another.', ['Go left', 358], ['Go right', 112])], n:[end('dead', 'You pitch over the side of the walkway.')]}));
def(396, end('dead', 'The Dark Elves have invited you as dinner.'));
def(397, st(2, 'a night’s rest'), K('day'), ch('Morning at the second rope-bridge.', ['Back in the boat and sail on up the river', 361], ['Leave the boat and walk north-east along the trail', 9]));
def(398, K('race', {y:186, n:212, sk:7, noSk:1, draw:'y', q:'Two dice for you and two for Morn (no Skill added): a draw or better and you get away'}));
def(399, iff('f:human363', [unflag('human363'), to(328)], [flag('slavers'), ch('Liethif dies in the Elf Bane spores; Baliel leaves.', ['Enter the fungus tunnel to search Liethif’s body', 62], ['Leave the slavers’ camp', 123])]));
def(400, end('win', 'Corianthus is free, the Dark Elves are driven out, and north-east Allansia is saved.'));
const PG0 = 14, PGN = 146;
const PG = [0, 14, 14, 14, 15, 15, 15, 15, 16, 16, 17, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 22, 22, 22, 23, 23, 23, 24, 24, 25, 25, 25, 25, 26, 26, 27, 27, 28, 28, 28, 28, 29, 29, 29, 30, 30, 31, 31, 31, 32, 32, 32, 33, 33, 33, 34, 34, 34, 35, 35, 35, 36, 36, 36, 36, 37, 37, 37, 37, 38, 38, 39, 39, 39, 40, 40, 40, 40, 41, 41, 41, 42, 42, 42, 43, 43, 44, 44, 44, 44, 44, 45, 45, 45, 45, 46, 46, 46, 46, 47, 47, 47, 47, 48, 48, 48, 48, 49, 49, 49, 49, 50, 50, 50, 50, 51, 51, 52, 52, 52, 52, 52, 53, 53, 53, 53, 54, 54, 55, 55, 55, 55, 55, 56, 57, 57, 58, 58, 58, 58, 59, 59, 59, 59, 60, 60, 60, 60, 61, 61, 61, 62, 62, 62, 62, 62, 62, 63, 63, 64, 64, 65, 65, 65, 66, 66, 66, 67, 67, 67, 68, 68, 68, 69, 69, 69, 69, 69, 70, 70, 70, 70, 70, 71, 71, 72, 72, 72, 72, 73, 73, 73, 73, 74, 74, 74, 75, 75, 76, 76, 76, 77, 77, 77, 78, 78, 78, 79, 79, 80, 80, 80, 81, 81, 82, 82, 82, 82, 83, 83, 83, 83, 84, 84, 85, 86, 86, 86, 86, 87, 87, 88, 88, 88, 89, 89, 90, 90, 90, 91, 91, 91, 91, 92, 92, 93, 93, 93, 93, 93, 93, 94, 94, 94, 95, 95, 96, 96, 97, 97, 97, 97, 98, 98, 99, 99, 99, 99, 100, 101, 101, 102, 102, 103, 103, 104, 104, 105, 105, 105, 105, 106, 106, 106, 107, 107, 107, 108, 108, 108, 108, 109, 109, 109, 109, 110, 110, 110, 110, 111, 111, 111, 112, 112, 112, 112, 113, 113, 113, 114, 114, 114, 115, 115, 116, 116, 116, 117, 117, 117, 117, 118, 118, 119, 119, 120, 120, 121, 121, 121, 121, 121, 122, 122, 123, 123, 123, 123, 124, 124, 124, 125, 125, 125, 125, 125, 125, 126, 126, 126, 127, 127, 127, 128, 128, 129, 129, 129, 129, 130, 130, 130, 131, 131, 132, 132, 133, 133, 133, 133, 134, 134, 134, 134, 135, 135, 136, 136, 137, 137, 137, 138, 138, 139, 139, 139, 140, 140, 140, 141, 141, 142];
const PE = [0, 14, 14, 15, 15, 15, 15, 16, 16, 17, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 22, 22, 22, 23, 23, 23, 24, 24, 25, 25, 25, 25, 26, 26, 27, 27, 28, 28, 28, 28, 29, 29, 29, 30, 30, 31, 31, 31, 32, 32, 32, 33, 33, 33, 34, 34, 34, 35, 35, 35, 36, 36, 36, 36, 37, 37, 37, 37, 38, 38, 39, 39, 39, 40, 40, 40, 40, 41, 41, 41, 42, 42, 42, 43, 43, 44, 44, 44, 44, 44, 45, 45, 45, 45, 46, 46, 46, 46, 47, 47, 47, 47, 48, 48, 48, 48, 49, 49, 49, 49, 50, 50, 50, 50, 51, 51, 52, 52, 52, 52, 52, 53, 53, 53, 53, 54, 54, 55, 55, 55, 55, 55, 56, 57, 57, 58, 58, 58, 58, 59, 59, 59, 59, 60, 60, 60, 60, 61, 61, 61, 62, 62, 62, 62, 62, 62, 63, 63, 64, 64, 65, 65, 65, 66, 66, 66, 67, 67, 67, 68, 68, 68, 69, 69, 69, 69, 69, 70, 70, 70, 70, 70, 71, 71, 72, 72, 72, 72, 73, 73, 73, 73, 74, 74, 74, 75, 75, 76, 76, 76, 77, 77, 77, 78, 78, 78, 79, 79, 80, 80, 80, 81, 81, 82, 82, 82, 82, 83, 83, 83, 83, 84, 84, 85, 86, 86, 86, 86, 87, 87, 88, 88, 88, 89, 89, 90, 90, 90, 91, 91, 91, 91, 92, 92, 93, 93, 93, 93, 93, 93, 94, 94, 94, 95, 95, 96, 96, 97, 97, 97, 97, 98, 98, 99, 99, 99, 99, 100, 101, 101, 102, 102, 103, 103, 104, 104, 105, 105, 105, 105, 106, 106, 106, 107, 107, 107, 108, 108, 108, 108, 109, 109, 109, 109, 110, 110, 110, 110, 111, 111, 111, 112, 112, 112, 112, 113, 113, 113, 114, 114, 114, 115, 115, 116, 116, 116, 117, 117, 117, 117, 118, 118, 119, 119, 120, 120, 121, 121, 121, 121, 121, 122, 122, 123, 123, 123, 123, 124, 124, 124, 125, 125, 125, 125, 125, 125, 126, 126, 126, 127, 127, 127, 128, 128, 129, 129, 129, 129, 130, 130, 130, 131, 131, 132, 132, 133, 133, 133, 133, 134, 134, 134, 134, 135, 135, 136, 136, 137, 137, 137, 138, 138, 139, 139, 139, 140, 140, 140, 141, 141, 142, 143];
const RULINGS = [
  ['Herbs', 'You start with 5 Bundles of Herbs. The guide offers a Bundle at any time out of a fight: each restores up to 4 Stamina.'],
  ['Your bow', 'Your quiver holds at most 6 arrows. When the book lets you shoot, the guide offers each arrow in turn: roll two dice, equal to or less than your Skill and it hits for 2 Stamina. After a miss you may Test your Luck: Lucky and it hits after all, Unlucky and your bow-string snaps for the rest of that encounter.'],
  ['Days', 'Your adventure begins on Highday night; the first day you tick off is Stormsday. The guide counts the days for you and shows the day of the week.'],
  ['Turning to a number you work out', 'Where the book has you add numbers or work out a paragraph (a puzzle, a password, an item’s number), the guide asks you for the number and turns there. A wrong number takes you wherever it leads, as in the book.'],
  ['Items with numbers', 'The guide keeps the numbers the book gives your items: the components on their labels, the Snake Ring’s coils, the Ring of Three Centuries, the Brain Slayer Amulet’s symbol, the Love Potions and Mystery Potion X.'],
  ['Paragraphs you visit and come back from', 'The leather bundle (278), Fangnir’s page on Dangerous Fungi (243) and the look at the Dark Elf lair (153) are offered among your choices once the book allows them; afterwards the guide brings you back where you were.'],
  ['Mystery Potion X', 'The guide offers it in place of one arrow whenever you may shoot: two dice, equal to or less than your Skill and it hits, doing one die of Stamina. The bottle is used up either way.'],
  ['Istu', 'Once Istu joins you he fights beside you in every hand-to-hand fight (not while you shoot): the guide rolls his blows each round. He cannot be hurt, but he loses 3 Stamina for each fight he takes part in and cannot be healed; at 0 he is dispelled.'],
  ['Without your sword', 'If you lose your sword, the guide takes 2 off your Attack Strength until you find another weapon.'],
  ['The Brain Slayer Amulet', 'While you wear it you have −2 Skill; the guide offers taking it off or putting it back on at any time out of a fight.'],
  ['Thyra’s lightning in your sword', 'After 226 your hits on Black Flyers and Dark Elves do 3 Stamina, for four such battles.'],
  ['The disguise', 'After you drink the transformation potion (317), the guide turns the words “because you are human” into the paragraph 10 lower for you (at 110 and 287).'],
  ['Istu’s warning (363)', 'The guide sends you to 328 the first time a Dark Elf speaks to you in the lair after Istu’s warning.']
];
const DAYS = ['Highday night', 'Stormsday', 'Moonsday', 'Fireday', 'Earthday', 'Windsday', 'Seaday', 'Highday'];
const dayName = c => { const d = num(F0(c).day); return d === 0 ? DAYS[0] : DAYS[((d - 1) % 7) + 1]; };
const skNow = c => num(c.sk) - (F0(c).noSword ? 2 : 0);
const bowOk = c => !F0(c).noBow && num(F0(c).arrows) > 0;
const coils = c => hasI(c, 'Fourteen-coiled Snake Ring') ? 14 : hasI(c, 'Seven-coiled Snake Ring') ? 7 : 0;
const ringSum = c => coils(c) + (hasI(c, 'Ring of Three Centuries') ? 300 : 0);
const loves = c => inv(c).filter(x => /^Love Potion \d$/.test(x)).map(x => +x.slice(-1)).sort((a, b) => b - a);
const PZ = {27:0, 42:317, 71:27, 78:200, 114:230, 278:157};
const pzAns = c => { const s = c.g && c.g.sec; if(s === '94' || s === '173') return F0(c).xx ? 329 : 309; if(s === '99') return coils(c) + 30; if(s === '103') return ringSum(c); return PZ[s]; };
const WALKS = ['77', '112', '124', '146', '177', '193', '302', '358', '370', '13', '280', '3', '348', '91', '353', '363', '288'];
const fnx = {
  lkT(c, s, h){ const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1);
    h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? s.y : s.n; },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure');
    h.say(c, `Test your Skill: ${t} against ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? s.y : s.n; },
  pz(c, s, h){ return [{t:'num', q:s.q, k:'pz', min:1, max:400, goto:true, btn:'Turn to it', simAns:pzAns(c) || 1}]; },
  day(c, s, h){ const F = F0(c); F.day = num(F.day) + 1; h.say(c, `A new day: ${dayName(c)} (day ${F.day}).`); return []; },
  dayIs(c, s, h){ h.say(c, `Today is ${dayName(c)}.`); return A(dayName(c) === s.d ? s.y : s.n); },
  dayIs3(c, s, h){ const t = s.m[dayName(c)]; h.say(c, `Today is ${dayName(c)}.`); return [to(t != null ? t : s.n)]; },
  dayMod(c, s, h){ const t = num(F0(c).dm) + num(s.mods[dayName(c)]); h.say(c, `${num(F0(c).dm)}, ${dayName(c)}: ${t} against your Skill of ${num(c.sk)}.`); return A(t <= num(c.sk) ? s.y : s.n); },
  day81(c, s, h){ return [dz('dm', '2d6', `Roll two dice (today is ${dayName(c)}: Moonsday −4, Fireday −2, Windsday +2, Seaday +4)`), fn('dayMod', {mods:{Moonsday:-4, Fireday:-2, Windsday:2, Seaday:4}, y:152, n:175})]; },
  day265(c, s, h){ return [dz('dm', '2d6', `Roll two dice (today is ${dayName(c)}: Moonsday −5, Windsday +1, Seaday +3)`), fn('dayMod', {mods:{Moonsday:-5, Windsday:1, Seaday:3}, y:81, n:386})]; },
  herbs(c, s, h){ const F = F0(c); F.herbs = Math.max(0, num(F.herbs) + num(s.n)); h.say(c, `Bundles of Herbs: ${F.herbs}.`); return []; },
  herbsUse(c, s, h){ return []; },
  fortune(c, s, h){ c.lkI = num(c.lkI) + 1; c.lk = c.lkI; h.say(c, `Luck restored, and 1 added to Initial Luck: ${c.lk}.`); return []; },
  arrows(c, s, h){ F0(c).arrows = 6; h.say(c, 'Your quiver is full: 6 arrows.'); return []; },
  healBy(c, s, h){ const n = s.half ? Math.ceil(num(c.stI) / 2) : num(s.n); c.st = Math.min(num(c.stI), num(c.st) + n); h.say(c, `Stamina ${c.st}.`); return []; },
  stK(c, s, h){ const n = num(F0(c)[s.k]) * num(s.mul || 1); c.st = num(c.st) - n; h.say(c, `−${n} Stamina (${s.why}). Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', s.why)]; return []; },
  st2d(c, s, h){ return [dz('s2', '2d6', 'Roll two dice: the Stamina you lose'), fn('stK', {k:'s2', why:s.why})]; },
  skInit(c, s, h){ if(num(c.skI) < num(s.max)){ c.skI = num(c.skI) + 1; c.sk = num(c.sk) + 1; h.say(c, `Initial Skill ${c.skI}.`); } return []; },
  luckAdd(c, s, h){ return [dz('la', '2d6', s.q), fn('luckAdd2', s)]; },
  luckAdd2(c, s, h){ const t = num(F0(c).la) + (F0(c).mam2 ? 2 : 0), ok = t <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `${t} against your Luck: ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return A(ok ? s.y : s.n); },
  luckM(c, s, h){ return [dz('la', '2d6', 'Test your Luck, taking 1 from the roll for each hit the Mammoth landed'), fn('luckM2', s)]; },
  luckM2(c, s, h){ const t = num(F0(c).la) - num(F0(c).mamHits), ok = t <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `${t} against your Luck: ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return A(ok ? s.y : s.n); },
  mamCount(c, st, f, h){ F0(c).mamHits = num(f.lost); },
  lairLuck(c, s, h){ if(hasI(c, 'Crystal ball')){ h.say(c, 'Lokimur’s crystal ball protects your mind: you are Lucky, and lose no Luck.'); return A(s.y); } return s.two ? [fn('lkT', {y:[fn('lkT', {y:A(s.y), n:A(s.n), q:'Test your Luck (second time)'})], n:A(s.n), q:'Test your Luck (first time)'})] : [fn('lkT', {y:A(s.y), n:A(s.n)})]; },
  r2m1le(c, s, h){ return [fn('cmpS', {d:'2d6', add:-1, y:A(s.y), n:A(s.n), q:'Roll two dice and take 1: equal to or less than your Skill'})]; },
  r2m3le(c, s, h){ return [fn('cmpS', {d:'2d6', add:-3, y:A(s.y), n:A(s.n), q:'Roll two dice and take 3: equal to or less than your Skill'})]; },
  cmpS(c, s, h){ return [dz('cs', s.d, s.q), fn('cmpS2', s)]; },
  cmpS2(c, s, h){ const t = num(F0(c).cs) + num(s.add), ok = t <= num(c.sk); h.say(c, `${t} against your Skill of ${num(c.sk)}: ${ok ? 'yes' : 'no'}.`); return ok ? s.y : s.n; },
  /* Attack Strength contests outside a fight */
  race(c, s, h){ return [dz('ra', '2d6', s.q || 'Your Attack Strength: two dice'), dz('rb', '2d6', 'Your opponent’s: two dice'), fn('race2', s)]; },
  race2(c, s, h){ const F = F0(c), a = num(F.ra) + (s.noSk ? 0 : skNow(c)), b = num(F.rb) + (s.noSk ? 0 : num(s.sk) + num(s.add)); h.say(c, `${a} against ${b}.`);
    if(a === b){ if(s.draw === 'y') return A(s.y); if(s.draw === 'n') return A(s.n); h.say(c, 'A draw: roll again.'); return [fn('race', s)]; } return A(a > b ? s.y : s.n); },
  race3(c, s, h){ F0(c).r3 = 0; return [fn('race3b', s)]; },
  race3b(c, s, h){ F0(c).r3 = num(F0(c).r3) + 1; return [fn('race', {sk:s.sk, add:s.add, draw:'y', y:A(s.y), n:num(F0(c).r3) >= 3 ? A(s.n) : [fn('race3b', s)], q:`Attempt ${num(F0(c).r3)} of 3: your Attack Strength against Iulien’s (Skill 7, less 2)`})]; },
  /* the bow */
  bowShot(c, s, h){ if(!bowOk(c)){ h.say(c, F0(c).noBow ? 'You have no bow with you.' : 'You have no arrows left.'); return A(s.n); }
    return [fn('arrow', {}), dz('bw', '2d6', s.q + ': two dice, equal to or less than your Skill hits'), fn('bowShot2', s)]; },
  arrow(c, s, h){ const F = F0(c); F.arrows = Math.max(0, num(F.arrows) - 1); return []; },
  bowShot2(c, s, h){ const t = num(F0(c).bw), ok = t <= num(c.sk); h.say(c, `${t}: ${ok ? 'a hit' : 'a miss'}.`); if(ok) return [fn('bowHit', s)];
    return [ch('Your arrow misses.', ['Test your Luck to turn the miss into a hit (Unlucky: your bow-string snaps)', [fn('lkT', {y:[fn('bowHit', s)], n:[flag('snap'), note('Your bow-string snaps.')].concat(A(s.n))})]], ['Accept the miss', A(s.n)])]; },
  bowHit(c, s, h){ if(s.set) F0(c)[s.set] = 1; return A(s.y); },
  bowFight(c, s, h){ const F = F0(c); F.bf = {foes:s.foes.map(x => Object.assign({}, x)), n:s.n, win:s.win, after:s.after || null}; F.snap = 0; return [fn('bf1')]; },
  bf1(c, s, h){ const F = F0(c), B = F.bf, live = B.foes.filter(x => x.st > 0);
    if(!live.length){ h.say(c, 'Your shots have killed it.'); return A(B.win); }
    const o = [];
    if(num(B.n) > 0 && bowOk(c) && !F.snap) o.push([`Fire an arrow at ${live[0].n} (${num(F.arrows)} left; ${B.n} shot${B.n > 1 ? 's' : ''} before it reaches you)`, [fn('arrow'), dz('bw', '2d6', 'Your arrow: two dice, equal to or less than your Skill hits'), fn('bf2')]]);
    if(num(B.n) > 0 && hasI(c, 'Mystery Potion X') && !F.noBow) o.push(['Throw Mystery Potion X instead of an arrow', [drop('Mystery Potion X'), dz('bw', '2d6', 'The phial: two dice, equal to or less than your Skill hits'), fn('bf3')]]);
    o.push(['Draw your sword and fight', [fn('bf4')]]);
    if(o.length === 1) return [fn('bf4')];
    return [ch(`${live.map(x => `${x.n} (Stamina ${x.st})`).join(', ')}.`, ...o)]; },
  bf2(c, s, h){ const F = F0(c), B = F.bf, x = B.foes.find(y => y.st > 0), t = num(F.bw), ok = t <= num(c.sk); B.n = num(B.n) - 1;
    if(ok){ x.st -= 2; h.say(c, `${t}: a hit. ${x.n} Stamina ${Math.max(0, x.st)}.`); return [fn('bf1')]; }
    h.say(c, `${t}: a miss.`);
    return [ch('Your arrow misses.', ['Test your Luck to turn the miss into a hit (Unlucky: your bow-string snaps)', [fn('lkT', {y:[fn('bf2h')], n:[flag('snap'), note('Your bow-string snaps.'), fn('bf1')]})]], ['Accept the miss', [fn('bf1')]])]; },
  bf2h(c, s, h){ const B = F0(c).bf, x = B.foes.find(y => y.st > 0); x.st -= 2; h.say(c, `Lucky: the arrow hits. ${x.n} Stamina ${Math.max(0, x.st)}.`); return [fn('bf1')]; },
  bf3(c, s, h){ const F = F0(c), B = F.bf, t = num(F.bw); B.n = num(B.n) - 1; if(t <= num(c.sk)) return [dz('mx', '1d6', 'The acid splashes: one die, the Stamina it loses'), fn('bf3b')]; h.say(c, `${t}: the phial smashes harmlessly on the floor.`); return [fn('bf1')]; },
  bf3b(c, s, h){ const B = F0(c).bf, x = B.foes.find(y => y.st > 0), n = num(F0(c).mx); x.st -= n; h.say(c, `The acid burns ${x.n}: −${n}, Stamina ${Math.max(0, x.st)}.`); return [fn('bf1')]; },
  bf4(c, s, h){ const B = F0(c).bf, live = B.foes.filter(x => x.st > 0); if(!live.length) return A(B.win); return [fight0(live.map(x => foe(x.n, x.sk, x.st)), {mode:B.mode || (live.length > 1 ? 'seq' : undefined), win:A(B.win)})]; },
  bow88(c, s, h){ return [fn('bowFight', {n:2, foes:[foe('First Slykk', 8, 2)], win:297}), ]; },
  mystery96(c, s, h){ return []; },
  /* fights and contests from the book */
  beetle60(c, s, h){ return [ch('Write down a number from 1 to 6: when you jump.', ...[1, 2, 3, 4, 5, 6].map(n => [String(n), [flag('bg', n), dz('bt', '1d6', 'Roll one die: when the Beetle would hit you'), fn('beetle60b')]]))]; },
  beetle60b(c, s, h){ const F = F0(c), g = num(F.bg), b = num(F.bt); h.say(c, `You guessed ${g}; the Beetle’s number is ${b}.`);
    if(Math.abs(g - b) <= 1) return [to(46)];
    if(g < b){ c.st = num(c.st) - 1; h.say(c, `Too early: a glancing blow, −1 Stamina. Stamina ${c.st}.`); } else { c.st = num(c.st) - 2; h.say(c, `Too late: −2 Stamina. Stamina ${c.st}.`); }
    if(num(c.st) <= 0) return [end('dead', 'The Giant Stag Beetle crushes you.')];
    return [ch('The Beetle skids round to charge again.', ['Try to dodge again', [fn('beetle60')]], ['Fight it with your sword', 283])]; },
  beetle254(c, s, h){ F0(c).bdm = 0; F0(c).bsh = 3; return [fn('beetle254b')]; },
  beetle254b(c, s, h){ const F = F0(c); if(num(F.bsh) <= 0 || !bowOk(c) || F.snap) return [fn('beetle254c')];
    return [ch(`The Giant Stag Beetle charges (shots left ${F.bsh}; hits ${num(F.bdm) / 2}).`, ['Fire an arrow', [fn('arrow'), dz('bw', '2d6', 'Your arrow: two dice, equal to or less than your Skill hits'), fn('beetle254d')]], ['Stop shooting', [fn('beetle254c')]])]; },
  beetle254d(c, s, h){ const F = F0(c), t = num(F.bw); F.bsh = num(F.bsh) - 1; if(t <= num(c.sk)){ F.bdm = num(F.bdm) + 2; h.say(c, `${t}: a hit.`); } else h.say(c, `${t}: a miss.`); return [fn('beetle254b')]; },
  beetle254c(c, s, h){ const F = F0(c); if(num(F.bdm) >= 6) return [to(308)]; return [ch('The Beetle is still thundering towards you.', ['Dodge out of its way', 60], ['Draw your sword and fight', 283])]; },
  beetleFight(c, s, h){ const d = num(F0(c).bdm); F0(c).bdm = 0; return [fight0(foe('Giant Stag Beetle', 9, Math.max(1, 6 - d)), {win:308})]; },
  slykk207(c, s, h){ return [fight0(foe('First Slykk', 8, 2), {rounds:2, after:[fn('slykk207b')], win:[fight0(foe('Second Slykk', 6, 5), {win:267})]})]; },
  slykk207b(c, s, h){ const st1 = num(F0(c)._foeSt) || 2; return [fight0([foe('First Slykk', 8, st1), foe('Second Slykk', 6, 5)], {mode:'all', win:267, note:'The second Slykk arrives: both together'})]; },
  weedCrush(c, st, f, h){ c.st = num(c.st) - 1; h.say(c, `The Strangle Weed crushes you: −1 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'The Strangle Weed crushes the life out of you.')]; },
  mould114(c, s, h){ F0(c).mw = 0; F0(c).ml = 0; return [fn('mould2')]; },
  mould2(c, s, h){ return [dz('ra', '2d6', 'Your Attack Strength: two dice'), dz('rb', '2d6', 'The Vampyric Slime Mould’s (Skill 9): two dice'), fn('mould3')]; },
  mould3(c, s, h){ const F = F0(c), a = num(F.ra) + skNow(c), b = num(F.rb) + 9; h.say(c, `${a} against ${b}.`);
    if(a > b){ F.mw = num(F.mw) + 1; F.ml = 0; } else if(b > a){ F.ml = num(F.ml) + 1; F.mw = 0; }
    if(num(F.ml) >= 2) return [to(83)]; if(num(F.mw) >= 2) return [to(134)]; return [fn('mould2')]; },
  mist356(c, s, h){ return [dz('mi', '4d6', 'Roll four dice: more than your Stamina and the mist hurts you'), fn('mist2')]; },
  mist2(c, s, h){ const t = num(F0(c).mi); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); if(t > num(c.st)) return [stDieS('the poisonous mist')]; return []; },
  /* Morn Preeler */
  morn381f(c, s, h){ const F = F0(c); return [fight0(foe('Morn Preeler', 7, F.mornSt != null ? F.mornSt : 8), {onHit:'morn381', onRound:'mornSave', win:[unflag('mornSt'), to(249)]})]; },
  mornSave(c, st, f, h){ F0(c).mornSt = Math.max(0, f.foes[0].st); },
  morn381(c, st, f, r, h){ const x = f.foes[0]; F0(c).mornSt = Math.max(0, x.st); if(x.st <= 0) return;
    if(!r) return {label:'Morn loses the round: two dice against his Stamina', n:2};
    if(!f.pend.stage){ const t = r[0] + r[1]; if(t <= x.st){ h.say(c, `${t}: the fight goes on.`); return; } h.say(c, `${t}: more than his Stamina.`); return {label:'Roll one die against his Stamina', n:1, stage:2}; }
    h.say(c, `${r[0]} against his Stamina of ${x.st}.`); return {end:[to(r[0] > x.st ? 155 : 196)]}; },
  morn155(c, s, h){ return [ch('Morn makes a run for the window.', ['Let him escape', 271], ['Dive after him to bring him down', 340], ['Swipe at him with your sword (2 Stamina; you may Test your Luck)', [fn('morn155b')]])]; },
  morn155b(c, s, h){ return [ch('Your blow hits.', ['Test your Luck to make it a severe wound (Lucky 4, Unlucky 1)', [fn('lkT', {y:[fn('morn155c', {d:4})], n:[fn('morn155c', {d:1})]})]], ['Just the 2', [fn('morn155c', {d:2})]])]; },
  morn155c(c, s, h){ const F = F0(c), m = (F.mornSt != null ? F.mornSt : 8) - num(s.d); F.mornSt = m; h.say(c, `Morn’s Stamina ${Math.max(0, m)}.`); return [to(m <= 0 ? 249 : 271)]; },
  /* the Ghost of Khornu Wych */
  ghostAdd(c, s, h){ const F = F0(c); F.ghostHits = num(F.ghostHits) + num(s.n); F.ghostHit = 1; return []; },
  ghost111(c, s, h){ return [fight0(foe('Ghost', 9, 8), {key:'ghost', onWound:'ghostW', flee:{to:150, free:1, label:'Run back the way you came'}, fleeTo131:1, win:22, note:'Its hits drain your life-force instead of Stamina: the guide counts them'})]; },
  ghostW(c, st, f, r, h){ const F = F0(c); c.st = num(c.st) + num(f.pend.d); F.ghostHits = num(F.ghostHits) + 1; F.ghostHit = 1; h.say(c, `The Ghost has hit you ${F.ghostHits} time${F.ghostHits > 1 ? 's' : ''}.`); if(F.ghostHits > 10) return 'dead'; },
  ghost44(c, s, h){ const n = num(F0(c).ghostHits), T = [[2, 1, 2, 1], [4, 2, 4, 2], [6, 4, 8, 3], [8, 7, 14, 4], [10, 11, 22, 5]];
    if(n > 10) return [end('dead', 'The Ghost has drained all your life-force.')];
    const r = T.find(x => n <= x[0]); if(r){ c.sk = num(c.sk) - r[1]; c.st = num(c.st) - r[2]; c.lk = num(c.lk) - r[3]; h.say(c, `${n} hits: −${r[1]} Skill, −${r[2]} Stamina, −${r[3]} Luck.`); }
    if(num(c.st) <= 0) return [end('dead', 'The Ghost’s touch drains your life.')]; return []; },
  /* Istu */
  istu120(c, s, h){ const F = F0(c); return [fight0(foe('Mirror Demon', 8, 10), {noIstu:1, champs:[{n:'Istu', sk:12, st:Math.max(1, num(F.istuSt))}], champLose:[fn('istu120b')], onRound:'istuSave', win:[fn('istuEnd'), to(70)], note:'Istu fights the Mirror Demon; if she wins, you must finish her off'})]; },
  istu120b(c, s, h){ const F = F0(c), m = num(F._foeSt) || 10; F.istu = 0; h.say(c, 'Istu is destroyed and returns to his own plane.'); return [fight0(foe('Mirror Demon', 8, m), {noIstu:1, loseRow:1, loseRowTo:6, win:70, note:'If she wins an Attack Round against you, turn to 6'})]; },
  istuSave(c, st, f, h){ const ch = (f.champs || [])[0]; if(ch) F0(c).istuSt = Math.max(0, ch.st); },
  istuEnd(c, s, h){ const F = F0(c); F.istuSt = num(F.istuSt) - 3; if(F.istuSt <= 0){ F.istu = 0; h.say(c, 'Istu’s earthly form is gone: he returns to his own plane.'); } else h.say(c, `Istu: Stamina ${F.istuSt}.`); return []; },
  istu256(c, s, h){ const F = F0(c); return [fight0(foe('Pnea', 11, 17), {noIstu:1, champs:[{n:'Istu', sk:12, st:Math.max(1, num(F.istuSt))}], champLose:[end('dead', 'Pnea turns on you and rends you to pieces.')], onRound:'istuSave', win:[fn('istuEnd'), to(363)], note:'Istu fights Pnea; if Pnea wins, he turns on you'})]; },
  /* circles and potions */
  circleSet(c, s, h){ F0(c).circle = s.n; h.say(c, `You write ${s.n} in a circle.`); return []; },
  circle(c, s, h){ return [to(F0(c).circle || 19)]; },
  useLove(c, s, h){ const L = loves(c); F0(c).loveN = L[0] || 1; const n = 'Love Potion ' + (L[0] || 1); const i = inv(c).indexOf(n); if(i >= 0) c.inv.splice(i, 1); return []; },
  potRoll(c, s, h){ return [dz('pr', '1d6', `Roll one die: equal to or less than the Love Potion’s number (${num(F0(c).loveN)})`), fn('potRoll2', s)]; },
  potRoll2(c, s, h){ const r = num(F0(c).pr); return [to(r <= num(F0(c).loveN) ? s.y : s.n)]; },
  /* Lokimur */
  lokiQ(c, s, h){ const F = F0(c), here = c.g && c.g.sec; if(!s.first){ F.lq = num(F.lq) + 1; F['lq' + here] = 1; if(F.lq >= 2) return [to(274)]; }
    const L = [['Thyra Migurn (if you know of her)', 39, 'f:thyra'], ['What has happened to Sardath', 97], ['Corianthus (if you know of him)', 181, 'f:cori'], ['The Black Flyers', 368], ['The Toa-Suo', 385]].filter(x => !F['lq' + x[1]] && String(x[1]) !== here);
    return [ch(s.first ? 'What do you need to know?' : 'You may ask another.', ...L)]; },
  /* the trader */
  shop263(c, s, h){ const F = F0(c), o = [], b = (n, cost, k, steps) => { if(k && F['sh' + k]) return; o.push([`${n} (${cost} Gold Piece${cost > 1 ? 's' : ''})`, [gold(-cost), flag('bought')].concat(k ? [flag('sh' + k)] : [], steps, [fn('shop263')]), 'afford:' + cost]); };
    b('Phial of Shapechanger Oil', 3, 0, [item('Shapechanger Oil')]); b('Phial of Sleeping Draught', 4, 0, [item('Sleeping Draught')]);
    [[1, 1], [2, 3], [3, 5], [4, 7], [5, 9]].forEach(([n, p]) => b('Love Potion No. ' + n, p, 'l' + n, [item('Love Potion ' + n)]));
    b('Potion of Fortune', 10, 'pf', [item('Potion of Fortune')]); b('Potion of Strength', 10, 'ps', [item('Potion of Strength')]);
    b('1: Dried Chameleonite Blood', 13, 'c1', [item('Component 1: Dried Chameleonite Blood'), flag('comps')]); b('6: Powdered Pegasus Feathers', 16, 'c6', [item('Component 6: Powdered Pegasus Feathers'), flag('comps')]);
    if(F.bought || num(c.gold) < 1) o.push(['That is all: bid the man farewell', []]);
    return [ch(`The trader’s placard (you must buy at least one thing). Gold ${num(c.gold)}.`, ...o)]; }
};
const H2 = {drop:(c, n) => { const i = inv(c).indexOf(n); if(i >= 0) c.inv.splice(i, 1); }};
const book0 = {id:'ff:49', sys:'ff', title:'Siege of Sardath', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:[], prov0:0, gold0:15, potion:false,
  kit:['Sword', 'Bow', 'Leather armor', 'Backpack', 'Council Ring'],
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, '']},
  kitText:'Your sword, your bow with a full quiver of 6 arrows, supple leather armor, a backpack with 15 Gold Pieces and 5 Bundles of Herbs, and your Council Signet Ring.',
  startLine:'Grimmund, in the Forest of Night: the Council has called you in the middle of Highday night.',
  begin(c){ const F = F0(c); F.herbs = 5; F.arrows = 6; F.day = 0; F.noBow = 1; },
  test(c, t){ if(t === 'rings') return ringSum(c) > 0; if(t === 'silver') return hasI(c, 'Silver sword'); if(t === 'snake') return coils(c) > 0; if(t === 'love') return loves(c).length > 0; },
  fightStart(c, st, f, h){ const F = F0(c);
    if(F.istu && num(F.istuSt) > 0 && !st.noIstu && f){ f.allies = f.allies || []; f.allies.push({n:'Istu (unseen; cannot be hurt)', sk:12, st:99, st0:99, id:'aI', istu:1}); st._istu = 1; h.say(c, 'Istu fights at your side.'); } },
  fightWon(c, st, h){ const F = F0(c);
    if(st._istu){ F.istuSt = num(F.istuSt) - 3; if(F.istuSt <= 0){ F.istu = 0; h.say(c, 'Istu’s earthly form is gone: he returns to his own plane.'); } else h.say(c, `Istu loses 3 Stamina: ${F.istuSt}.`); }
    if(st._thyra){ F.thyraSword = num(F.thyraSword) - 1; if(F.thyraSword <= 0) h.say(c, 'The lightning in your sword is spent.'); } },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk' && F.noSword) return v - 2;
    if(kind === 'dmg' && x && num(F.thyraSword) > 0 && /Dark Elf|Black Flyer/.test(x.n)){ st._thyra = 1; return 3; }
    if(kind === 'foeDmg' && x && x.noHit) return 0;
    return v; },
  fightActs(c, st, f){ const A2 = []; if(st.fleeTo131 && f && !f.pend) A2.push({label:'Make a run for the secret door in the sarcophagus (turn to 131)', noRoll:true, run:(c, f, r, h) => [to(131)]}); return A2; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const F = F0(c), o = [];
    if(num(F.herbs) > 0 && num(c.st) < num(c.stI)) o.push(['Use a Bundle of Herbs (4 Stamina)', [fn('herbs', {n:-1}), fn('healBy', {n:4})]]);
    if(hasI(c, 'Potion of Strength') && num(c.st) < num(c.stI)) o.push(['Drink the Potion of Strength', [drop('Potion of Strength'), {t:'restore', a:['st']}]]);
    if(hasI(c, 'Potion of Fortune')) o.push(['Drink the Potion of Fortune (+1 Initial Luck)', [drop('Potion of Fortune'), fn('fortune')]]);
    if(hasI(c, 'Brain Slayer Amulet')) o.push(F.amuletOn ? ['Take off the Brain Slayer Amulet (+2 Skill)', [unflag('amuletOn'), sk(2, 'taking off the amulet', {temp:1})]] : ['Put on the Brain Slayer Amulet (−2 Skill)', [flag('amuletOn'), sk(-2, 'the heavy amulet', {temp:1})]]);
    if(hasI(c, 'Leather bundle')) o.push(['Examine the ivory squares in the leather bundle (278)', [callTo(278)]]);
    if(hasI(c, 'Fangnir’s Encyclopaedia')) o.push(['Read “Dangerous Fungi” in Fangnir’s Encyclopaedia (243)', [callTo(243)]]);
    if(F.lair288 && WALKS.includes(c.g.sec)) o.push(['Change your mind and look at the Dark Elf lair (153)', [callTo(153)]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Day', dayName(c)], ['Herbs', String(num(F.herbs))], ['Arrows', F.noBow ? 'bow left behind' : String(num(F.arrows))]]; if(F.istu) r.push(['Istu', String(num(F.istuSt))]); if(num(F.ghostHits)) r.push(['Ghost hits', String(F.ghostHits)]); if(num(F.thyraSword) > 0) r.push(['Lightning sword', `${F.thyraSword} battles`]); return r; }
};
window.BOOKS.ff49 = book0;
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), to(1));
})();
