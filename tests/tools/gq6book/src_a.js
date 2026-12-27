/* J. H. Brennan, Realm of Chaos (GrailQuest 6, 1986). Sections 1 to 221, the call from Merlin, PIP TRIUMPHANT and the
   Dreamtime (d2 to d12). Glastonbury Village is walked from the map on page 202, the Castle from the plan on page 204, and
   the Astral Plane from the picture and Key on page 203.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy. Steps run by gqg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const PG=__PG__; PG.start = 2;
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const lp = (n, why) => ({t:'lp', n, why}), half = why => ({t:'lp', half:true, why});
const gold = (n, why) => ({t:'gold', n, why});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const roll = (q, n, rows, o) => Object.assign({t:'roll', q, n, tbl:(rows||[]).map(r => [r[0], r[1], A(r[2])])}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes}, o||{}); for(const k of ['win','lose','ko','ghost','dead','peace','bribed']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee) f.flee = [f.flee[0], A(f.flee[1])]; return f; };
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const die = x => ({t:'die', x});
const secret = (q, too, no, alt) => Object.assign({t:'secret', q, to:String(too), no:A(no)}, alt ? {alt} : {});
const count = (k, n) => ({t:'count', k, n});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const DREAM = {noArmour:true, noWeapons:true, noMagic:true};
const WAKE = [fn('dreamBack')];
const once = (k, ...s) => iff('!f:got_' + k, [flag('got_' + k), ...s], []);
const MAP = fn('village');                       /* the map of Glastonbury Village, page 202 */
const PLAN = fn('plan');                         /* the Castle Plan, page 204 */
const KEYR = [fn('keyRoll')];                    /* a roll on the Key in 162 */
/* the end of a sphere on the Astral Plane: Pathwalk if you can, else roll on the Key; p = the paths the section names */
const AST = (...p) => { const o = []; for(let i = 0; i < p.length; i += 2) o.push([p[i], String(p[i + 1])]); return fn('astral', {p:o}); };
const pit = (n, back) => def(n, roll('The pit: two dice of LIFE POINTS lost', 2, [], {k:'pit', luck:false}), fn('pitHurt'), ...[].concat(back));

/* Merlin calling, and the story */
def('start', ch('Merlin, in a hurry: a curse on Camelot.', ['This is your first time: the rules, at 1', 1], ['You know the basic rules of GrailQuest: turn direct to 2', 2]));
def(1, note('The rules: LIFE POINTS (two dice times four, best of three tries, plus up to 10 PERMANENT LIFE POINTS), combat (EJ hits on 4 and does +5; your Dragonskin Jacket is found), Friendly Reactions, Bribery, Healing, Sleep and the Dreamtime, and EXPERIENCE. Magic will not work: it is part of the Curse.'), to(2));
def(2, note('Merlin\u2019s barrel, and Merlin in his long johns. Pip\u2019s body, with a broadsword. The inventory: you may take only six things; anything over that rots.'),
  {t:'shop', g:0, max:6, q:'Choose six items from Merlin\u2019s inventory', done:'I have my six'}, to(10));
def(10, note('Out of the barrel: the grainfields parched, Glastonbury under a grey fog, Castle Camelot a looming fungoid mass.'), to(22));
def(22, note('THE CURSE: how it came about, in Merlin\u2019s telling.'), to(50));
def(50, note('A thunderstone in Glastonbury Square: Revenge is Sweet, signed Kran the Terrible. But there is no such registered wizard.'), ch('Merlin suggests Glastonbury, or a run at Castle Camelot.', ['Troll up Cadbury Hill to the Castle, at 17', 17], ['Visit Glastonbury, at 34', 34]));

/* Glastonbury Village (the map on page 202) */
def(34, note('The road to Glastonbury, a disaster area; into the damp, chill fog. Study the map of Glastonbury on page 202.'), MAP);
def(5, ch('The village well, silent as the tomb. There are steps cut into the stonework, fairly recently.', ['Climb down the steps, at 64', 64], ['Back to your map', [MAP]]));
def(64, roll('Climbing down the slippery steps: 5 or more', 2, [[2, 4, [to(45)]], [5, 12, [to(37)]]]));
def(45, lp(-5, 'the shock of the fall'), to(37));
def(37, note('A room at the bottom of the well: one of Merlin\u2019s houses. The books are rubbish; in the dead ashes of the alchemist\u2019s furnace lies a green stone.'), ch('The green stone.', ['Take it, at 56', 56], ['Leave it, and climb out to your map', [MAP]]));
def(56, note('EJ is sure it is cursed: green stones always are.'), ch('Still want it?', ['Take the green stone, at 73', 73], ['Changed your mind: climb out to your map', [MAP]]));
def(73, once('stone', item('green stone'), count('stone', 3)), note('Only a magical tingle. Rub it at 12 now, or keep it and turn to 12 only when you want to use it (from your Quest Journal).'),
  ch('The green stone.', ['Rub it now, at 12', 12], ['Keep it, and climb the steps to your map', [MAP]]));
def(12, fn('stoneUse'), fn('gdNow'));
def(7, note('The Gatehouse: no Sam, no guard at all. Silent, cold and empty.'), MAP);
def(20, ch('The village duckpond: three ducks swimming backwards, and bubbles near the middle as if somebody were drowning.', ['Leap into the pond, at 3', 3], ['Feed the ducks, at 63', 63], ['Stay dry: back to your map', [MAP]]));
def(63, note('The ducks look suitably grateful.'), to(20));
def(3, roll('Splash! Can you swim? 4 or more', 1, [[1, 3, [to(28)]], [4, 6, [to(40)]]]));
def(28, die('You sink like a stone.'));
def(40, fight([{n:'Loch Duckpond Monster', lp:30, hit:6, dmg:5, id:'duckmonster', oneShot:true}], {fr:false, oneHit:'One successful savage from it is the end of you.',
  note:'One blow decides it: if it savages you once, you are dead; if you hit it once, you win. It needs 6, and would do +5.', win:6}));
def(6, ch('The huge corpse of the Loch Duckpond Monster, dragged to the edge.', ['A quick postmortem: cut it open, at 39', 39], ['Not you: turn to 16', 16]));
def(16, iff('rul:r16=b', [note('No numbers are printed for Honest Albert: by the ruling, he storms off with his honor unsatisfied.'), to('16b')], []), iff('lp<15', [note('Honest Albert sees you are hurt already: honor is satisfied, and he leaves.'), to('16b')], [fight([{n:'Honest Albert', lp:30, hit:6, dmg:3, id:'albert', koAt:15, hum:true, sex:'m'}], {fr:true, koBelow:15,
  note:'Not a fight to the death. If he brings you below 15 LIFE POINTS he leaves, honor satisfied; bring him to 15 and he runs off screaming abuse. His numbers are not printed: see the ruling.', win:'16b', ko:'16b'})]));
def('16b', ch('Honest Albert has gone.', ['Cut open the goldfish, at 39', 39], ['Back to your map', [MAP]]));
def(39, flag('knows60'), item('parchment: a secret entrance to Camelot at 60'), note('Inside the monster, a bottle with a parchment: there\u2019s a secret entrance to Camelot at 60.'),
  ch('The parchment.', ['Find out now, at 60', 60], ['Keep it for later, and go on with Glastonbury from your map', [MAP]]));
def(30, note('The market square, empty: only the well (5 on your map) at the centre.'), MAP);
def(38, ch('Glastonbury Abbey: incense, Gregorian chant, and two burly tonsured monks on the door. \u2018Kiss off!\u2019', ['Challenge them, at 25', 25], ['Back to your map', [MAP]]));
def(25, note('If you kill them, a bolt of lightning strikes you dead; they may batter you to 14, since Right is on their side.'), ch('Still fight them?', ['Fight, at 31', 31], ['Back off to another place on your map', [MAP]]));
def(31, fight([1, 2].map(i => ({n:`monk ${i}`, lp:20, hit:5, dmg:3, id:'monk' + i, koAt:4, monk:true, hum:true, sex:'m'})), {fr:false,
  note:'Unarmed, but they hit on 5 and do +3. Bring them both below 5 and they surrender. Kill even one of them and a bolt of lightning strikes you dead.', win:48}));
def(48, flag('knows60'), note('The Abbot: the source of the Curse is on the Astral Plane; its entrance is on top of Glastonbury Tor, past the Guardian Wyrm; for that you need Pendragon\u2019s Mirrored Shield; for that, the secret way into Camelot. He whispers: go to 60.'),
  ch('The Abbot\u2019s advice.', ['Go to 60 right away', 60], ['Explore some more of Glastonbury', [MAP]]));
def(42, note('The town Almshouse, locked and barred. You kick the door in: a neat Nerd in white spats, once of the Treasure Room in the Ghastly Kingdom of the Dead. \u2018Fill in this form.\u2019'),
  ch('The Nerd.', ['Waste time on red tape, at 8', 8], ['Beat the information out of him, at 13', 13], ['A dead loss: back to your map', [MAP]]));
def(8, note('The form, in a code of some sort.'), secret('If you can read the form, follow what it says', 13, [MAP]));
def(13, ch('The mystic word: a lonely road. South-east, fog-shrouded buildings; north-west, a marsh with a rounded hill.', ['South-east, to 34', 34], ['North-west along the road, to 32', 32]));
def(47, ch('Acton\u2019s Farm: crabby old Bartholomew Acton, his pitchfork, and a bull mastiff the size of a drayhorse.', ['Stick around, at 70', 70], ['Smile politely and back off to your map', [MAP]]));
def(70, note('Clarence the mastiff licks your face: old Acton knows you, Freeman John\u2019s young\u2019un. Kran is hiding out on Glastonbury Tor, he says, and you cannot get there without Pendragon\u2019s Mirrored Shield, which lies in Castle Camelot. Take Rufus with you, he suggests.'),
  fn('acton'));
def(9, flag('dog'), fn('dogJoin'), note('Clarence (or Rufus, or Spot): 25 LIFE POINTS, fangs on 5, +4. He fights for you if you ask, but not to the death: he stops at 5 LIFE POINTS, and will not fight at all until healed above 5. He may be killed in a fight.'), to(70));
def(51, once('key51', item('key to the stockyard')), note('The Marketmaster, Bernard Gruikback: the stockyard\u2019s empty, but take the key if you want it.'), MAP);
def(58, iff('has:key to the stockyard', [ch('The stockyard, locked.', ['Use your key, at 4', 4], ['Back to your map', [MAP]])], [note('The stockyard, locked, and you have no key.'), MAP]));
def(4, ch('The stockyard: empty, as the Marketmaster said.', ['Search it thoroughly, at 11', 11], ['Back to your map', [MAP]]));
def(11, note('Absolutely nothing of interest.'), MAP);
def(54, ch('The Town Hall, locked up and plastered with \u2018Go Away\u2019 notices. One small window on the second floor is not boarded up.', ['Climb up to it, at 15', 15], ['Creep away to your map', [MAP]]));
def(15, roll('Climbing the side of the Town Hall: 6 or more', 2, [[2, 5, [to(19)]], [6, 12, [to(27)]]]));
def(19, die('You fall on your head.'));
def(27, note('Ten feet up, Constable Grimes: \u2018Tell it to the Beak.\u2019'), to(18));
def(18, note('Glastonbury Nick: a 10\u2019 \u00d7 10\u2019 cell, no windows, and a rat. Your trial is set for February 31.'),
  ch('The rat.', ['Attack it, at 29', 29], ['Talk to it, at 52', 52], ['Sit still until hunger carries you off to 14', [die('You starve to death in the cell.')]]));
def(52, ch('The rat looks at you blankly.', ['Keep up the conversation, at 35', 35], ['Attack it, at 29', 29], ['Starve quietly to death', [die('You starve to death in the cell.')]]));
def(29, fight([{n:'rat', lp:33, id:'rat', rat:true}], {note:'Tougher than it looks, with a poisonous bite: once it has bitten you even once, you lose 5 more LIFE POINTS every round until you or it is dead.', win:21}));
def(35, note('The rat talks: rats get out of cells through holes. The hole is under the pile of straw.'), to(21));
def(21, note('A portable hole, in pieces: cut them out and assemble a complete circle (the picture in section 21), then proceed to the section number shown.'), secret('The section number on the assembled hole', 24, [note('That is not the number the hole shows: you are still in the cell.'), to(21)]));
def(24, note('The hole opens into a tunnel deep underground.'), to(34));
def(62, note('The Abbey House, a pile of rotted rubble. The Abbey itself, at 38, looks all right.'), MAP);
def(67, ch('The village cattle-pen, empty, and not cleaned out lately.', ['Search it, at 23', 23], ['Back to your map', [MAP]]));
def(23, note('Nothing much of interest.'), MAP);

/* Castle Camelot from outside */
def(17, flag('been17'), ch('The road up Cadbury Hill, rutted to a goat track; the Castle a squatting toad of grey fungus, the drawbridge up, the portcullis rusted.', ['Swim the moat, at 26', 26], ['Bravely announce your arrival, at 43', 43], ['Write it off, and make for Glastonbury, at 34', 34]));
def(26, note('Thick pea soup, corrosive: after fifteen minutes you are still a few yards from the bank. You swim back.'), ch('Still outside.', ['Announce your arrival, at 43', 43], ['Head for Glastonbury, at 34', 34]));
def(43, note('From deep within the castle, something giggles evilly. That is the only answer you will get.'), ch('Still outside.', ['Swim the moat, at 26', 26], ['Hightail it off to Glastonbury, at 34', 34]));

/* the secret way: the cave and the tunnels under Cadbury Hill */
def(60, flag('knows60'), ch('A path that twists and turns, through a coughing wood, a dell and wasteland, to the entrance of a deep, dark cave.', ['Enter it, at 36', 36], ['Back to Glastonbury, at 34', 34], ['The familiar road to the Castle, at 17', 17]));
def(36, ch('A tunnel, descending sharply, to a tridentine fork.', ['North, to 33', 33], ['North-west, to 41', 41], ['North-east, to 46', 46]));
def(33, ch('Another tridentine fork.', ['North, to 44', 44], ['North-west, to 49', 49], ['North-east, to 53', 53], ['South, to 36', 36]));
def(41, ch('A blank wall to the north-west.', ['South-east, to 36', 36]));
def(46, ch('A blank wall to the north-east.', ['South-west, to 36', 36]));
def(53, ch('A blank wall to the north-east.', ['South-west, to 33', 33]));
def(44, ch('A crossroads.', ['North, to 57', 57], ['South, to 33', 33], ['West, to 65', 65], ['East, to 71', 71]));
def(65, ch('A blank wall to the west.', ['East, to the crossroads at 44', 44]));
def(71, ch('A blank wall to the east.', ['West, to the crossroads at 44', 44]));
def(49, ch('A small open chamber.', ['South-east, to 33', 33], ['Due south, to 59', 59]));
def(59, ch('The tunnel angles north and east; a secret crawlspace runs north-east.', ['North, to 49', 49], ['East, to 80', 80], ['The crawlspace north-east, to 36', 36]));
def(80, ch('The tunnel angles north and west.', ['North, to 61', 61], ['West, to 59', 59]));
def(57, ch('A small chamber, and a lever: PULL LEVER TO TELEPORT.', ['Pull the lever: to 41', 41], ['The northern passage, to 86', 86], ['South, to 44', 44]));
def(61, ch('A small chamber, and a lever: PUSH LEVER UP OR DOWN TO TELEPORT.', ['Push it up: to 57', 57], ['Push it down: to 71', 71], ['South, to 80', 80], ['North, to 101', 101], ['North-west, to 97', 97], ['East, to 90', 90]));
const TRAP = (n, fall, q, go) => def(n, roll('A pit trap: 3 or more and you avoid it', 1, [[1, 2, [to(fall)]], [3, 6, [ch(q, ...go)]]]));
TRAP(86, 66, 'A dead end to the north.', [['South, to the chamber at 57', 57]]);
TRAP(90, 72, 'A blank wall to the east.', [['West, to the chamber at 61', 61]]);
TRAP(101, 74, 'A dead end to the north.', [['South, to the chamber at 61', 61]]);
TRAP(83, 69, 'A blank wall to the north-west.', [['South-east, to 77', 77]]);
TRAP(93, 88, 'A blank wall to the north-east.', [['South-west, to 77', 77]]);
pit(66, [ch('Out of the pit.', ['Climb back up to 86', 86])]);
pit(72, [ch('Out of the pit.', ['Climb back up to 90', 90])]);
pit(74, [ch('Out of the pit.', ['Climb back up to 101', 101])]);
pit(69, [ch('Out of the pit.', ['Climb back up to 83', 83])]);
pit(88, [ch('At the bottom of the pit.', ['Climb back up to 93', 93], ['Take the secret passage from the bottom of the pit, to 95', 95])]);
def(97, ch('A passage.', ['South-east, to 61', 61], ['North-west, to 77', 77]));
def(77, ch('A passage.', ['South-east, to 97', 97], ['North-west, to 83', 83], ['North-east, to 93', 93]));

/* Camelot dungeons */
def(95, flag('inCamelot'), ch('Through a sliding panel into a dank stone cell of Camelot dungeons. Its door lies open.', ['Through it, to 68', 68], ['Search the cell, at 104', 104]));
def(104, note('Nothing here of use to man or beast.'), to(68));
def(68, ch('A dimly lit corridor running north and south; the cell to the east, a corridor west.', ['South, to 91', 91], ['North, to 75', 75], ['West, to 100', 100], ['East, to 95', 95]));
const CELLS = ch('Six bolted cell doors, the bolts on the outside, unguarded.', ['Cell 1, at 89', 89], ['Cell 2, at 98', 98], ['Cell 3, at 108', 108], ['Cell 4, at 117', 117], ['Cell 5, at 126', 126], ['Cell 6, at 139', 139], ['South along the corridor, to 68', 68]);
def(75, CELLS);
def(89, ch('Three Fungoid Zombies! They are slow: you might slam the door again.', ['Fight them, at 84', 84], ['Slam the door: 4 or more', [roll('Slam the door: 4 or more', 1, [[1, 3, [to(85)]], [4, 6, [to(103)]]])]]));
def(85, note('Not quick enough.'), to(84));
def(103, note('The door slams shut in their hideous faces.'), to(75));
def(84, fight([1, 2, 3].map(i => ({n:`Fungoid Zombie ${i}`, lp:22, hit:6, dmg:3, id:'fzombie' + i, strangle:true})), {note:'Each has 22 LIFE POINTS, hits on 6 and does +3; a natural 12 from any of them strangles you to death.', win:105}));
def(105, ch('Zombies pong after you have killed them.', ['Search them, at 130', 130], ['Back to 75', 75]));
def(130, note('Searching Zombies is dangerous: Fungoid Rot eats PERMANENT LIFE POINTS.'), ch('Still search?', ['Search, at 112', 112], ['Stay healthy: back to 75', 75]));
def(112, roll('Searching the Zombies: 6 or more', 2, [[2, 5, [to(123)]], [6, 12, [to(142)]]]));
def(123, flag('rot'), note('A cotton reel, a bit of candle, dead matches and a steel knitting needle; an elastic band. And a bad case of Fungoid Rot: from now on you lose one PERMANENT LIFE POINT every time you have a fight (one ordinary LIFE POINT a fight once your PERMANENT LIFE POINTS are gone).'),
  ch('The third Zombie.', ['Search it, at 153', 153], ['Leave it: back to 75', 75]));
def(142, once('plans', item('plans for a Prehistoric Creep Machine')), note('A cotton reel, a bit of candle, dead matches, a steel knitting needle, an elastic band. And the third Zombie carries a full set of plans for a Prehistoric Creep Machine: they are on page 207. Make one of your own and it might come in handy (your Quest Journal has the button for when you have made it).'), to(75));
def(153, once('plans', item('plans for a Prehistoric Creep Machine')), note('The third Zombie carries a full set of plans for a Prehistoric Creep Machine: they are on page 207. Make one of your own and it might come in handy (your Quest Journal has the button for when you have made it).'), to(75));
def(98, note('Nothing at all. What sort of idiot bars an empty cell?'), to(75));
def(108, ch('A corpse, clutching a piece of parchment.', ['Read it, at 114', 114], ['Back to 75', 75]));
def(114, note('The parchment, in a code: NEETRUOFOTENOG.'), to(75));
def(117, lp(-15, 'the black shape that passes through you'), ch('Something got out. The cell is very dark.', ['Enter it, at 106', 106], ['Back to 75', 75]));
def(106, once('wand', item('Healing Wand')), note('An ebony Healing Wand: two dice of LIFE POINTS each use, but it is faulty: roll one die first, and a 6 blows your head off. Use it from your Quest Journal.'), to(75));
def(126, ch('A stately, scarlet-robed figure in a pointed hat: the Wizard Kran!', ['Hurl yourself upon him, at 160', 160], ['A bit of a chat, at 167', 167]));
def(160, die('A bolt of purple lightning turns you into a cube of plum-flavoured jelly.'));
def(167, ch('Kran says he has had terrible publicity. Put down your sword a minute and he\u2019ll explain.', ['Put down EJ, at 174', 174], ['Hurl yourself upon him, at 160', 160]));
def(174, once('ukey', item('Universal Key')), flag('kranTold'), note('Kran is an escapologist, not a wizard. The culprit is the Phantom Grunweazel (Dum da dum dum!), on the Astral Plane, through the megalithic gate on Glastonbury Tor, past the Wyrm, with Pendragon\u2019s Mirror Shield. Without the Universal Key you won\u2019t open the box where Pendragon hid the Shield, and he gives you the Key.'), to(75));
def(139, fight([{n:'Great Hairy Thing', lp:30, hit:5, dmg:3, id:'hairything'}], {bribe:3, note:'30 LIFE POINTS, hits on 5, +3. It can be bribed with 1,000 Gold Pieces.', win:109}));
def(109, once('pots109', count('pot', 6)), note('Six healing potions in the urns, each two dice of LIFE POINTS.'), to(75));
def(91, ch('A corridor ending south in gloomy steps down, and a dull red light below.', ['Down the steps, to 81', 81], ['North, to 68', 68]));
def(81, note('A torture chamber. Before the Iron Maiden, his back to you, a hooded muscle man chuckles; someone groans inside it.'), ch('The Iron Maiden.', ['Leap bravely towards it, at 96', 96], ['Creep back up the steps, to 91', 91]));
def(96, note('Boris talks so much that you get in the first blow: 7 of his LIFE POINTS gone.'),
  fight([{n:'Boris, the Famous Torturer of Camelot', lp:23, hit:5, dmg:5, id:'boris', hum:true, sex:'m'}], {fr:false, first:'foe', note:'30 LIFE POINTS less the 7 you have taken; he hits on 5 with the chain-mace, +5.', win:78}));
def(78, note('FREDA, the Iron Maiden, locked with a two-figure combination, numbered 1 to 9. Find the two figures, add 100, and turn to that section.'), secret('The two figures, plus 100', 134, [note('The lock will not open.'), to(91)]));
def(134, flag('fiendRhyme'), note('The Poetic Fiend, punctured but cheerful, with a limerick. His rhyme for the Mirrored Shield: climb steps from here and steps again; turn right, then left, then right again; enter in the second door (careful of the floor); then solve the puzzle of the purse.'), to(91));
def(100, fight([1, 2, 3].map(i => ({n:`fungoid guard ${i}`, lp:25, hit:5, dmg:3, id:'fguard' + i, hum:true, sex:'m'})), {bribe:3, bribeEach:true,
  note:'25 LIFE POINTS each, hit on 5, +3 with rusty swords. A bribe of 1,000 Gold Pieces each lets you run back to 68 (not west).', bribed:68, win:[ch('The guards are dead.', ['Back to 68', 68], ['West, to 82', 82])]}));
def(82, ch('Stairs going up!', ['Climb them, to 102', 102], ['Back through the guardroom to 68', 68]));
def(102, ch('An open hallway, empty.', ['North, to 128', 128], ['South, to 136', 136], ['West, to 145', 145], ['East, to 100', 100]));
def(136, note('A chute, and the corridor blocked beyond it. Scrawled numbers on the wall: 14 5 5 20 18 21 15 6 15 20 19 4 15 12 5 20 21 8 3 19 9 8 20.'), ch('The chute.', ['Slide down it, to 197', 197], ['Back to 102', 102]));
def(197, die('Down the chute.'));
def(145, ch('A door: DANGER KEEP OUT.', ['Open it, at 177', 177], ['Back to 102', 102]));
def(177, roll('A spear trap! 7 or more and it misses', 2, [[2, 6, [roll('The spear: two dice of LIFE POINTS', 2, [], {k:'spear', luck:false}), fn('spearHurt')]], [7, 12, [note('It misses.')]]]), to(102));
