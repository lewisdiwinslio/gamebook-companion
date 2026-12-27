/* J. H. Brennan, Realm of Chaos (GrailQuest 6, 1986). Sections 1 to 221, the call from Merlin, PIP TRIUMPHANT and the
   Dreamtime (d2 to d12). Glastonbury Village is walked from the map on page 202, the Castle from the plan on page 204, and
   the Astral Plane from the picture and Key on page 203.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy. Steps run by gqg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const PG={"1":2,"2":4,"3":6,"4":6,"5":6,"6":7,"7":7,"8":8,"9":8,"10":8,"11":9,"12":9,"13":10,"14":10,"15":10,"16":10,"17":11,"18":12,"19":12,"20":12,"21":13,"22":14,"23":15,"24":15,"25":15,"26":16,"27":16,"28":17,"29":17,"30":17,"31":17,"32":18,"33":19,"34":19,"35":19,"36":20,"37":20,"38":21,"39":22,"40":22,"41":22,"42":23,"43":24,"44":24,"45":24,"46":24,"47":24,"48":25,"49":26,"50":26,"51":26,"52":27,"53":28,"54":28,"55":28,"56":28,"57":29,"58":29,"59":29,"60":29,"61":30,"62":31,"63":31,"64":31,"65":31,"66":31,"67":31,"68":31,"69":31,"70":31,"71":33,"72":33,"73":33,"74":34,"75":34,"76":34,"77":34,"78":34,"79":35,"80":35,"81":35,"82":36,"83":36,"84":36,"85":37,"86":37,"87":37,"88":37,"89":37,"90":37,"91":37,"92":38,"93":38,"94":38,"95":39,"96":39,"97":39,"98":39,"99":40,"100":40,"101":40,"102":41,"103":41,"104":41,"105":41,"106":41,"107":41,"108":42,"109":42,"110":43,"111":43,"112":43,"113":43,"114":43,"115":43,"116":43,"117":44,"118":44,"119":45,"120":45,"121":46,"122":46,"123":47,"124":47,"125":48,"126":49,"127":49,"128":50,"129":50,"130":51,"131":51,"132":51,"133":52,"134":53,"135":54,"136":54,"137":54,"138":56,"139":56,"140":56,"141":56,"142":58,"143":58,"144":59,"145":59,"146":60,"147":60,"148":60,"149":60,"150":61,"151":62,"152":63,"153":64,"154":64,"155":64,"156":64,"157":65,"158":65,"159":66,"160":66,"161":66,"162":66,"163":68,"164":68,"165":68,"166":69,"167":69,"168":69,"169":70,"170":70,"171":71,"172":71,"173":72,"174":72,"175":73,"176":73,"177":74,"178":74,"179":75,"180":75,"181":76,"182":76,"183":77,"184":77,"185":78,"186":78,"187":78,"188":79,"189":79,"190":80,"191":80,"192":80,"193":81,"194":82,"195":82,"196":83,"197":84,"198":84,"199":84,"200":84,"201":85,"202":85,"203":86,"204":86,"205":86,"206":87,"207":87,"208":88,"209":88,"210":88,"211":90,"212":90,"213":90,"214":91,"215":91,"216":92,"217":93,"218":93,"219":94,"220":95,"221":95}; PG.start = 2;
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

/* the Dreamtime (pages 199 to 201): only when you decide to SLEEP; no magic, weapons or armor */
def('d2', note('You are falling, from a cliff onto jagged rocks.'), roll('The landing: two dice of LIFE POINTS', 2, [], {k:'fall', luck:false}), fn('lossK', {k:'fall', why:'the fall'}), WAKE);
def('d3', note('A wax doll of you, and a vat of healing ointment.'), roll('The Voodoo: one die, above 3 heals', 1, [[1, 3, [roll('The foul mixture: two dice of LIFE POINTS lost', 2, [], {k:'vood', luck:false}), fn('lossK', {k:'vood', why:'the Voodoo'})]], [4, 6, [roll('Two dice of LIFE POINTS back', 2, [], {heal:true, why:'the healing ointment', luck:false})]]]), WAKE);
def('d4', note('You dream you are dreaming you are dreaming\u2026 keep throwing until a double 6.'), roll('Break out of the dream: a double 6', 2, [[2, 11, [to('d4')]], [12, 12, WAKE]], {luck:false}));
def('d5', lp(-10, 'indigestion from a scrambled dragon\u2019s egg'), fn('dragonEgg'), WAKE);
def('d6', note('A swamp infested with Lizard Men: one die for how many.'), roll('How many Lizard Men: one die', 1, [], {k:'lizN', luck:false}), fn('lizards'));
def('d7', note('A banquet of the Borgias: a blue goblet and a red.'), roll('Which goblet: one die, up to 3 the red', 1, [[1, 3, [half('the curare in the red goblet')]], [4, 6, [fn('hemlock')]]], {luck:false}), WAKE);
def('d8', note('Merlin\u2019s perpetual motion spell: back to the start of the Dreamtime.'), roll('The Dreamtime: two dice', 2, [[2, 12, [fn('dreamGo')]]], {luck:false}));
def('d9', note('Three fireballs to dodge: one die each; more than 2 and it misses, and you add your score to your LIFE POINTS.'), ...[1, 2, 3].map(i => roll(`Fireball ${i}: one die`, 1, [[1, 2, [die('The fireball hits.')]], [3, 6, [fn('fbDodge')]]], {luck:false})), WAKE);
def('d10', note('A coded scroll in a musty cave: SPIELUNKER.'), WAKE);
def('d11', flag('fungoidD'), note('A noxious disease from a fungoid forest: one LIFE POINT a section until you chew a warthog\u2019s ear.'), WAKE);
def('d12', note('A warthog, and an almost irresistible urge to chew its ear. It prefers you leave its ears alone.'), ch('The warthog\u2019s ear.', ['Leave it alone', WAKE], ['Chew its ear: fight it to the death first', [fight([{n:'warthog', lp:22, hit:5, dmg:3}], {fr:false, you:DREAM, note:'22 LIFE POINTS, hits on 5, +3. No weapons, armor or magic in the Dreamtime.', win:[unflag('fungoidD'), note('You chew the warthog\u2019s ear.'), ...WAKE]})]]));

/* ---------- helpers ---------- */
const hasC = (c, n) => (c.inv || []).includes(n);
const F_ = c => (c.sf = c.sf || {});
const num = v => +v || 0;
const dropC = (c, n) => { const i = (c.inv || []).indexOf(n); if(i >= 0) c.inv.splice(i, 1); };
const ask = (f, A_) => { f.asks = f.asks || []; if(f.ask) f.asks.push(A_); else f.ask = A_; };
const nextAsk = f => { if(!f.ask && f.asks && f.asks.length) f.ask = f.asks.shift(); };
const liveF = f => f.list.filter(x => !x.dead && x.lp > (x.koAt != null ? x.koAt : 5));
const tgtOf = f => { const L_ = liveF(f); return L_.find(y => y.i === f.tgt) || L_[0]; };
const KEY = {2:'120', 3:'122', 4:'124', 5:'127', 7:'129', 8:'132', 10:'137', 11:'143'};
const PLACES = [[5, 'the village well'], [7, 'the Gatehouse'], [20, 'the duckpond'], [30, 'the market square'], [38, 'the Abbey'], [42, 'the Almshouse'], [47, 'Acton\u2019s Farm'], [51, 'the Marketmaster\u2019s house'], [54, 'the Town Hall'], [58, 'the stockyard'], [62, 'the Abbey House'], [67, 'the cattle-pen']];
const ROOMS = {'118':'the Throne Room', '164':'the Waiting Room', '172':'the Guardroom', '179':'the Courtyard', '176':'the King\u2019s anteroom', '185':'the west Stables', '190':'the east Stables', '199':'the Entrance and exit passage', '208':'the Throne Room\u2019s north-west door', '212':'the Throne Room\u2019s west door', '217':'the Guardroom\u2019s east door', '221':'the Guardroom\u2019s west door'};
const ADJ = {'118':['164', '208', '212', '176'], '164':['118', '172'], '172':['164', '179', '221', '217'], '179':['172', '185', '190', '199'], '176':['118'], '190':['179'], '185':['179']};
/* where a death sends you back to (Section 14: the start of the sequence where you were killed) */
const SEQ = {village:['34', 'Glastonbury Village'], gate:['17', 'the road to the Castle'], tunnels:['60', 'the secret way, at the cave'], dungeon:['95', 'Camelot dungeons, in the cell where you came in'], plan:['118', 'the Throne Room of the Castle'], tor:['32', 'the Great Marsh'], astral:['162', 'the Astral Plane']};
const seqOf = id => { const n = +id; if(!n) return null;
  if([17, 26, 43].includes(n)) return 'gate';
  if([60, 36, 33, 41, 44, 46, 49, 53, 57, 59, 61, 65, 66, 69, 71, 72, 74, 77, 80, 83, 86, 88, 90, 93, 97, 101].includes(n)) return 'tunnels';
  if([118, 164, 172, 176, 179, 185, 190, 199, 208, 212, 216, 217, 221].includes(n)) return 'plan';
  if([32, 55, 76, 79, 87, 92, 94, 99, 107, 121, 150].includes(n)) return 'tor';
  if([68, 75, 81, 82, 84, 85, 89, 91, 95, 96, 98, 100, 102, 103, 104, 105, 106, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 119, 123, 126, 128, 130, 131, 134, 135, 136, 139, 140, 142, 145, 148, 153, 154, 155, 157, 160, 163, 165, 167, 169, 171, 174, 175, 177, 180, 183, 186, 191, 193, 195, 197, 200, 203, 206].includes(n)) return 'dungeon';
  if(n >= 120 || n === 141 || n === 162) return 'astral';
  if([1, 2, 10, 22, 50].includes(n)) return 'start';
  return 'village'; };

const FN = {
  /* the map of Glastonbury Village */
  village(c, st, H){ const s = F_(c), seen = s.seen = s.seen || {}, o = [];
    for(const [n, nm] of PLACES) o.push([seen[n] ? `${n}: ${nm}` : `Number ${n} on your map`, [to(n)]]);
    if(s.knows60) o.push(['The secret way into Camelot, at 60', [to(60)]]);
    if(!H.test(c, 'rul:r34=b')){ o.push(['Leave by the Road to the Tor, at 32', [to(32)]]); o.push(['Leave, and climb Cadbury Hill to Camelot, at 17', [to(17)]]); }
    return [{t:'choose', q:'Glastonbury Village: the map on page 202. Choose a numbered place.', o}]; },
  /* the Castle Plan: from room to room, in order */
  plan(c, st, H){ const r = st.at || F_(c).room || '118', o = (ADJ[r] || ['118']).map(n => [`${ROOMS[n] ? ROOMS[n][0].toUpperCase() + ROOMS[n].slice(1) : 'Section ' + n}, at ${n}`, [to(n)]]);
    return [{t:'choose', q:`The Castle Plan (page 204): you are in ${ROOMS[r] || 'the Castle'}.`, o}]; },
  /* Section 163, and the northern door in its west wall */
  c163(c, st, H){ const north = H.test(c, 'rul:r163=b') ? '189' : '180';
    return [ch('A north-south corridor: T-junctions at both ends, a branch east midway, a branch west nearer the north, and two doors in the west wall.', ['The east-west corridor to the south, at 148', 148], ['The east-west corridor to the north, at 110', 110], ['The branch corridor east, at 154', 154], ['The branch corridor west, at 111', 111], [`The northernmost door in the west wall, at ${north}`, north], ['The door further south, at 119', 119])]; },
  /* old Acton's offer */
  acton(c, st, H){ const s = F_(c), o = [['Back to your map', [MAP]]];
    if(!s.dog) o.unshift(['Take Clarence with you: turn first to 9', [to(9)]]);
    o.unshift(s.been17 ? ['A return trip to the Castle, at 60', [flag('knows60'), to(60)]] : ['The Castle, at 17', [to(17)]]);
    return [{t:'choose', q:'Old Acton\u2019s advice. Take the mutt or not, then go.', o}]; },
  dogJoin(c, st, H){ if(c.dogLP == null) c.dogLP = 25; return []; },
  /* the green stone and its Green Dragon (12) */
  stoneUse(c, st, H){ c.stone = Math.max(0, num(c.stone) - 1); H.say(c, `You rub the green stone (${c.stone} ${c.stone === 1 ? 'call' : 'calls'} left).`); return []; },
  gdNow(c, st, H){ return [roll('The Green Dragon: one die, and note it', 1, [], {k:'gd1', luck:false}), roll('Again: higher than the first, and it fights for you', 1, [], {k:'gd2', luck:false}), fn('gdOut')]; },
  gdOut(c, st, H){ const a = num(c.sf.gd1), b = num(c.sf.gd2);
    if(b > a){ H.say(c, `${b} beats ${a}: the dragon would fight for you, but nothing is hassling you here, and it fades.`); return [ch('Back to where you were.', ['Climb the steps to your map', [MAP]])]; }
    H.say(c, `${b} against ${a}: the Green Dragon attacks you.`); return [fight([{n:'Green Dragon', lp:40, hit:6, flat:10, gold12:true}], {fr:false, note:'40 LIFE POINTS; its breath does 10 on any successful hit, and a throw of 12 turns you to solid gold. A fight to the death.', win:[ch('Back to where you were.', ['Climb the steps to your map', [MAP]])]})]; },
  gdOutside(c, st, H){ const a = num(c.sf.gd1), b = num(c.sf.gd2);
    if(b > a){ H.say(c, `${b} beats ${a}: the dragon would fight for you, but nothing is hassling you now, and it fades.`); return []; }
    H.say(c, `${b} against ${a}: the Green Dragon attacks you.`); return [fight([{n:'Green Dragon', lp:40, hit:6, flat:10, gold12:true}], {fr:false, note:'40 LIFE POINTS; its breath does 10 on any successful hit, and a throw of 12 turns you to solid gold. A fight to the death.'})]; },
  pitHurt(c, st, H){ H.chgLP(c, -num(c.sf.pit), {why:'the pit'}); return []; },
  spearHurt(c, st, H){ H.chgLP(c, -num(c.sf.spear), {why:'the spear'}); return []; },
  lossK(c, st, H){ H.chgLP(c, -num(c.sf[st.k]), {why:st.why}); return []; },
  gems(c, st, H){ c.gems = num(c.gems) + 20000; return []; },
  /* the Guardian Wyrm */
  wyrm32(c, st, H){
    if(F_(c).wyrmDead) return [note('The marsh, and the remains of the Guardian Wyrm: enemies you have killed stay dead. The way to the Tor is clear.'), to(99)];
    return [note('The road peters out into a great marsh. EJ complains about testing the ground. The Guardian Wyrm erupts, more than fifty feet of it, with EJ clamped in its teeth: 1,000 LIFE POINTS, strikes on 1, +50. Only Uther Pendragon ever beat it, with a magical Mirrored Shield.'),
      ch('The Guardian Wyrm.', ['Take your chances with the Mirrored Shield, at 55', 55, 'has:Pendragon\u2019s Mirror Shield'], ['Save yourself a lot of pain: go direct to 14', [die('The Guardian Wyrm.')]])]; },
  /* the case in the rubbish under the stables */
  shield216(c, st, H){ const needKey = H.test(c, 'rul:r216=b');
    if(needKey && !hasC(c, 'Universal Key')) return [note('A wooden case tagged \u2018Property of Uther\u2019, under the encyclopaedias, and locked: without the Universal Key you cannot open it. Up the spiral staircase and through a secret door into the throne room.'), to(118)];
    return [once('shield', item('Pendragon\u2019s Mirror Shield')), note('A ladder down, a twisting tunnel, an unlocked oak door, a room of amazing rubbish, and a case tagged \u2018Property of Uther\u2019: Pendragon\u2019s Mirror Shield! Up the spiral staircase and through a secret door into the throne room.'), to(118)]; },
  /* Merlin's vampire butler */
  vamp149(c, st, H){ const dm = H.test(c, 'rul:r149=b') ? 3 : 0, V = (o) => Object.assign({n:'vampire butler', lp:38, hit:3, dmg:dm, vamp:true, hum:true, sex:'m'}, o || {});
    const N = 'He hits on 3; his teeth\u2019s damage is not printed (see the ruling). A 12 from him fangs you in the throat: you die, and lose 15 LIFE POINTS from your next incarnation.';
    const o = [['Fight him to the death with EJ', [fight([V()], {fr:false, note:'38 LIFE POINTS. ' + N, win:204})]]];
    if(hasC(c, 'Stake (wooden, suitable for Vampires)')) o.unshift(['Use the wooden stake: your first successful strike finishes him', [fight([V({staked:true})], {fr:false, you:{hit:6, noWeapons:true}, note:'With the stake, not EJ: you hit on 6, and your first successful strike puts paid to him. ' + N, win:204})]]);
    return [note('Nothing happens, burglar or vandal; then a tap on your shoulder: \u2018I\u2019m the butler. Also the Security Officer\u2026\u2019 A vampire.'), {t:'choose', q:'The vampire.', o}]; },
  /* the Astral Plane: Pathwalking and the Key */
  pwZero(c, st, H){ F_(c).pw = 0; return []; },
  keyRoll2(c, st, H){ return [roll('The Key in 162 again: two dice', 2, [[2, 12, [fn('keyGo2')]]], {luck:false})]; },
  keyGo2(c, st, H){ const v = c.g.lastRoll; if(v === 6 || v === 9 || v === 12){ F_(c).pw = 2; H.say(c, `${v}: still a Pathwalker, for two paths.`); return [fn('keyRoll2')]; } return [note(`${v}: the Key sends you to the sphere at ${KEY[v]}.`), to(KEY[v])]; },
  keyRoll(c, st, H){ return [roll('The Key in 162: two dice', 2, [[2, 12, [fn('keyGo')]]], {luck:false})]; },
  keyGo(c, st, H){ const v = c.g.lastRoll, p = st.p || [];
    if(v === 6 || v === 9 || v === 12){ F_(c).pw = 2; H.say(c, `${v}: you are an Astral Pathwalker, for two paths.`);
      if(!p.length) return [note('You are still on the plain, with no sphere yet: roll on the Key again for the sphere you arrive at, keeping your Pathwalking.'), fn('keyRoll2')];
      return [FN.walkCh(p, 'You are a Pathwalker: walk a path (one more after this).')]; }
    return [note(`${v}: the Key sends you to the sphere at ${KEY[v]}.`), to(KEY[v])]; },
  walkCh(p, q){ return {t:'choose', q, o:p.map(([d, n]) => [`${d}, to ${n}`, [fn('walk'), to(n)]])}; },
  walk(c, st, H){ const s = F_(c); s.pw = Math.max(0, num(s.pw) - 1); H.say(c, s.pw ? 'You walk the path: one more path left.' : 'You walk the path: no Pathwalking left when you arrive.'); return []; },
  astral(c, st, H){ const s = F_(c), p = st.p || [];
    if(num(s.pw) > 0) return [FN.walkCh(p, 'You have Pathwalking left: walk a path.')];
    return [roll('No Pathwalking left: two dice on the Key in 162', 2, [[2, 12, [fn('keyGo', {p})]]], {luck:false})]; },
  ast178(c, st, H){ const w = H.test(c, 'rul:r178=b') ? 164 : 215; return [FN.astral(c, {p:[['North', '132'], ['West', String(w)], ['East', '205']]}, H)].flat(); },
  ast168(c, st, H){ return FN.astral(c, {p:[['West', '122'], ['North-west', '120'], ['South-east', '156']]}, H); },
  ast125(c, st, H){ const o = [['The winding path over the horizon, to 144', [to(144)]], ['The tunnel down, to 152', [to(152)]], ['Throw two dice to visit another sphere', [roll('Two dice on the Key in 162', 2, [[2, 12, [fn('keyGo', {p:[['North-east', '120'], ['South-east', '146']]})]]], {luck:false})]]];
    if(num(F_(c).pw) > 0) o.push(['Pathwalk north-east, to 120', [fn('walk'), to(120)]], ['Pathwalk south-east, to 146', [fn('walk'), to(146)]]);
    return [{t:'choose', q:'The asteroid.', o}]; },
  force202(c, st, H){ const s = F_(c);
    if(hasC(c, 'Amulet of Sarabanda') && s.amuletOn) return [note('Clunk! An invisible forcefield: but you are wearing the Amulet of Sarabanda.'), to(210)];
    if(hasC(c, 'Amulet of Sarabanda')) return [note('Clunk! An invisible forcefield; you carry the Amulet of Sarabanda, but do not wear it.'), FN.astral(c, {p:[['North-west', '192'], ['South-east', '151']]}, H)].flat();
    return [note('Clunk! An invisible forcefield, and no Amulet: the blow on the head kills you within eighteen seconds.'), die('The forcefield.')]; },
  koot(c, st, H){ const a = num(c.sf.kootMe), b = num(c.sf.kootIt);
    if(a === b){ H.say(c, `${a} each: try again.`); return [roll('Your strength: two dice', 2, [], {k:'kootMe'}), roll('The Kootbraker\u2019s strength: two dice', 2, [], {k:'kootIt', luck:false}), fn('koot')]; }
    if(a < b) return [die(`${a} against the Kootbraker\u2019s ${b}: your skull caves in.`)];
    H.say(c, `${a} against ${b}: you break the embrace.`); return [FN.astral(c, {p:H.test(c, 'rul:r124=b') ? [['South-east', '138'], ['More or less east', '133']] : [['South-east', '138'], ['West', '146']]}, H)].flat(); },
  /* the Dreamtime */
  dreamGo(c, st, H){ return [to('d' + c.g.lastRoll)]; },
  dreamBack(c, st, H){ if(!c.sf.sleptAt) return [to('34')]; const back = c.sf.sleptAt, q = c.sf.dreamQ; delete c.sf.sleptAt; delete c.sf.dreamQ; H.say(c, 'You wake.'); c.g.sec = back; c.g.q = q || []; return []; },
  dragonEgg(c, st, H){ if(num(c.lp) <= 0) return []; const cap = num(c.lpS) + num(c.perm), n = H.test(c, 'rul:rD5=b') ? num(c.lp) * 2 : Math.min(cap, num(c.lp) * 2); c.lp = n; H.say(c, `Dragon power: your LIFE POINTS are doubled, to ${n}.`); return []; },
  hemlock(c, st, H){ const cap = num(c.lpS) + num(c.perm), add = Math.floor(num(c.lp) / 2); H.chgLP(c, Math.min(add, Math.max(0, cap - num(c.lp))), {why:'the hemlock in the blue goblet'}); H.say(c, 'The blue goblet: half your LIFE POINTS added (no more than your starting total).'); return []; },
  fbDodge(c, st, H){ const v = num(c.g.lastRoll), cap = num(c.lpS) + num(c.perm); H.chgLP(c, Math.min(v, Math.max(0, cap - num(c.lp))), {why:'dodging a fireball'}); return []; },
  lizards(c, st, H){ const n = Math.max(1, num(c.sf.lizN)); return [fight(Array.from({length:n}, (_, i) => ({n:`Lizard Man ${i + 1}`, lp:10, hit:6, dmg:2})), {fr:false, you:DREAM, note:`${n} Lizard Men, 10 LIFE POINTS each, hit on 6, +2. Those you kill may come out of the dream to fight for you.`, win:[fn('lizKeep', {n})]})]; },
  lizKeep(c, st, H){ c.liz = (c.liz || []).concat(Array.from({length:st.n}, () => 10)); H.say(c, `${st.n} Lizard Man${st.n > 1 ? 'en' : ''} will fight for you in your adventure, until you or they are killed.`); return WAKE; },
  /* Section 14 */
  dead14(c, st, H){ const s = F_(c), q = SEQ[s.seq] || null, o = [];
    if(q) o.push([`Re-roll your LIFE POINTS and start again at ${q[1]} (${q[0]})`, [fn('restart', {to:q[0]})]]);
    o.push(['Re-roll your LIFE POINTS and go back to the very beginning (2)', [fn('restart', {to:'2', fresh:true})]]);
    return [{t:'choose', q:'Killed stone dead. Re-roll your LIFE POINTS: you need only go back to the start of the sequence where you were killed, unless you want the beginning.', o}]; },
  restart(c, st, H){ H.rollLP(c); const s = F_(c), keep = {}, fresh = st.fresh || H.test(c, 'rul:r14=b');
    for(const k of ['rul', 'seen', 'knows60', 'been17', 'kranTold', 'fiendRhyme', 'churchMan', 'rot', 'dog', 'amuletOn', 'helmOn', 'wyrmDead']) if(s[k] != null) keep[k] = s[k];
    for(const k of Object.keys(s)) if(/^got_/.test(k) && !fresh) keep[k] = s[k];
    if(s.vampNext){ c.lpS = Math.max(1, num(c.lpS) - 15); c.lp = Math.max(1, num(c.lp) - 15); H.say(c, 'The vampire\u2019s bite: 15 LIFE POINTS less in this incarnation.'); }
    if(fresh){ c.inv = ['Excalibur Junior', 'Dragonskin jacket']; c.gold = 0; c.gems = 0; c.pot = 0; c.salve = 0; c.stone = 0; c.madN = 0; c.liz = []; delete keep.amuletOn; delete keep.helmOn; delete keep.dog; c.dogLP = null; }
    c.sf = keep; c.sf.wpn = 'ej';
    H.say(c, `New LIFE POINTS: ${c.lp} (best of ${c.lpTries.join(', ')}).${fresh ? ' Only EJ and your Dragonskin Jacket go with you.' : ' You keep what you carried.'}`);
    if(st.to === '162') return [to(162)];
    return [to(st.to)]; }
};

/* ---------- companions: Clarence, the Green Dragon, Lizard Men out of the Dreamtime ---------- */
const allyList = f => f.allies || (f.allies = []);
const stopAt = a => a.k === 'dog' ? 5 : 0;
const fighting = a => a.lp > stopAt(a);
const pickTank = (c, f, H) => { f.tank = H.test(c, 'rul:rAlly=b') ? null : (allyList(f).find(fighting) || null); };
const syncAllies = (c, f) => { for(const a of allyList(f)){ if(a.k === 'dog') c.dogLP = a.lp; if(/^liz/.test(a.k)){ const i = +a.k.slice(3); if(c.liz && c.liz[i] != null) c.liz[i] = a.lp; } } if(c.liz) c.liz = c.liz.filter(v => v > 0); };
const ITEMS2 = ['Axe', 'Ant Farm', 'Boots', 'Cobweb spray', 'Fishing rod', 'Glitter powder', 'Hammer', 'Handkerchief', 'Knife', 'Mallet', 'Rope (50\u2019 coil)', 'Rations (week\u2019s supply)', 'Razor', 'Salt (1lb pack)', 'Saw', 'Slide trombone', 'Spikes', 'Stake (wooden, suitable for Vampires)', 'Talking Head (brass)', 'Toothbrush', 'Twine (200\u2019 ball)'];
const joinNow = (f, k) => { const i = f.queue.indexOf('you'); f.queue.splice(i >= 0 ? i + 1 : f.queue.length, 0, 'ally:' + k); };
const lastSum = f => f && f.atkD ? f.atkD.reduce((a, b) => a + b, 0) : 0;

const FA = {
  dog(c, st, f, H){ if(allyList(f).some(a => a.k === 'dog')) return; allyList(f).push({k:'dog', n:'Clarence', lp:num(c.dogLP), hit:5, dmg:4}); joinNow(f, 'dog'); pickTank(c, f, H); f.last = 'You set Clarence on them.'; H.say(c, f.last); },
  liz(c, st, f, H){ (c.liz || []).forEach((v, i) => { if(v > 0 && !allyList(f).some(a => a.k === 'liz' + i)) { allyList(f).push({k:'liz' + i, n:`Lizard Man ${i + 1}`, lp:v, hit:6, dmg:2}); joinNow(f, 'liz' + i); } }); pickTank(c, f, H); f.last = 'Your Lizard Men join the fight.'; H.say(c, f.last); },
  rub(c, st, f, H){ c.stone = Math.max(0, num(c.stone) - 1); ask(f, {k:'gd1', q:'The green stone: one die for the Green Dragon, and note it', n:1, hint:'Then one die again: higher and it fights for you'}); },
  gem(c, st, f, H){ dropC(c, 'horrorgem'); ask(f, {k:'gem', q:'Throw the horrorgem: one die, 5 or 6', n:1, hint:'Under 5 and it blows up in your face'}); },
  basher(c, st, f, H){ if(!hasC(c, 'Spook Basher')) c.inv.push('Spook Basher'); ask(f, {k:'basher', q:'Three quick cracks of the Spook Basher, then two dice: 6 or more', n:2, hint:'6 or more demolishes all three Spooks'}); }
};
const SA = {
  wand(c, H){ return [roll('The Healing Wand: one die first; a 6 blows your head off', 1, [[1, 5, [roll('Two dice of LIFE POINTS back', 2, [], {heal:true, why:'the Healing Wand', luck:false})]], [6, 6, [die('The faulty Healing Wand blows your head off.')]]], {luck:false})]; },
  pill(c, H){ return [to(183)]; },
  amuletOn(c, H){ c.sf.amuletOn = 1; H.say(c, 'You put on the Amulet of Sarabanda.'); },
  amuletOff(c, H){ delete c.sf.amuletOn; H.say(c, 'You take off the Amulet of Sarabanda, and carry it.'); },
  basher(c, H){ c.inv.push('Spook Basher'); H.say(c, 'You have made a Spook Basher from the plans on page 206.'); },
  creep(c, H){ c.inv.push('Prehistoric Creep Machine'); H.say(c, 'You have made a Prehistoric Creep Machine from the plans on page 207.'); },
  rub(c, H){ return [fn('stoneUse'), roll('The Green Dragon: one die, and note it', 1, [], {k:'gd1', luck:false}), roll('Again: higher than the first, and it fights for you', 1, [], {k:'gd2', luck:false}), fn('gdOutside')]; },
  dogPot(c, H){ c.pot = num(c.pot) - 1; return [roll('A dose of Healing Potion for Clarence: two dice', 2, [], {k:'dogH', luck:false}), fn('dogHeal')]; },
  gemsSay(c, H){}
};
FN.dogHeal = (c, st, H) => { c.dogLP = Math.min(25, num(c.dogLP) + num(c.sf.dogH)); H.say(c, `Clarence is back to ${c.dogLP} LIFE POINTS.`); return []; };

const book = {id:'gq:6', sys:'gq', title:'Realm of Chaos', series:'GrailQuest', start:'start', death:'14', S, fn:FN, FA, SA, freeShop:true, firstDefault:'roll2', bribeNoKill:true, noMagicRows:true,
  startLine:'Merlin calls you to Avalon: a curse on Camelot.',
  kit0:{inv:['Excalibur Junior', 'Dragonskin jacket'], ff:0, fb:0, pot:0, salve:0}, kit:{inv:['Excalibur Junior', 'Dragonskin jacket'], ff:0, fb:0, pot:0, salve:0},
  newNote:'Excalibur Junior is with you, and Merlin has found your old Dragonskin Jacket (armor 4). Magic will not work: it is part of the Curse.',
  secTitle(id){ return id === '16b' ? 'Section 16' : id === 'win' ? 'Pip Triumphant' : null; },
  ghostMsg(list){ return `${list.map(x => x.n).join(', ')}: already dead. Enemies you have killed stay dead.`; },
  shop:[['Merlin\u2019s inventory', ITEMS2.map(x => [x, 0, {one:true}])]],
  shopNote(c){ return 'Anything over six rots.'; },
  test(c, t){ let m; if((m = t.match(/^lp<(\d+)$/))) return num(c.lp) < +m[1]; },
  onEnter(c, id, H){ const s = F_(c), out = []; if(id === '14' || id === '12' || /^d\d/.test(id)) return out;
    const q = seqOf(id); if(q) s.seq = q;
    if(PLACES.some(p => String(p[0]) === id)){ s.seen = s.seen || {}; s.seen[id] = 1; }
    if(ADJ[id] && id !== '185') s.room = id; if(id === '216' || id === '208' || id === '212') s.room = '118'; if(id === '217' || id === '221') s.room = '172';
    if(s.fungoidD) out.push(lp(-1, 'the fungoid disease'));
    return out; },
  fightStart(c, st, f, H){ const s = F_(c), dream = !!(st.you || {}).noMagic && /^d\d/.test(c.g.sec);
    if(s.rot){ if(num(c.perm) > 0){ c.perm--; if(num(c.lp) > num(c.lpS) + num(c.perm)) c.lp = num(c.lpS) + num(c.perm); H.say(c, `Fungoid Rot: a PERMANENT LIFE POINT gone (${c.perm} left).`); } else { H.chgLP(c, -1, {why:'Fungoid Rot'}); } }
    if(!dream && hasC(c, 'Minor Amulet of Destruction') && num(c.madN) > 0){ c.madN--; f.mad = 1; H.say(c, `The Minor Amulet of Destruction: +5 on your first blow (${c.madN} more ${c.madN === 1 ? 'fight' : 'fights'}).`); } },
  roundAdj(c, st, f, q, H){ const nr = num(f.rnd) + 1;
    if(f.para){ f.para = 0; const i = q.indexOf('you'); if(i >= 0){ q.splice(i, 1); H.say(c, 'Paralysed: you miss a hit this round.'); } }
    if(st.merv && nr % 3 === 0){ H.chgLP(c, -10, {why:'the Mervillion\u2019s breath'}); H.say(c, 'The Mervillion\u2019s breath: 10 LIFE POINTS.'); }
    if(f.ratBit && nr > num(f.ratFrom)){ H.chgLP(c, -5, {why:'the rat\u2019s poison'}); H.say(c, 'The rat\u2019s poison: 5 LIFE POINTS.'); }
    for(const a of allyList(f)) if(fighting(a)){ const i = q.lastIndexOf('you'); q.splice(i >= 0 ? i + 1 : q.length, 0, 'ally:' + a.k); }
    if(!q.length) q.push('you'); },
  myDmg(c, st, x, dm, raw, H){ const f = c.g.fight; let d = dm; const notes = [];
    if(f.mad && dm > 0 && !f.madUsed){ f.madUsed = 1; d += 5; notes.push('The Minor Amulet of Destruction adds 5.'); }
    if(x.oneShot){ d = x.lp; notes.push('One savage is enough.'); }
    if(x.staked){ d = x.lp; notes.push('The stake puts paid to him.'); }
    if(x.pm){ d = -d; notes.push(`It adds to his LIFE POINTS instead (now ${x.lp - d}).`); }
    if(x.monk && x.lp - d <= 0){ f.monkKill = 1; notes.push('You have killed a monk: a bolt of lightning from Heaven.'); }
    return {dm:d, note:notes.join(' ')}; },
  foeHit(c, st, x, tot, H){ const f = c.g.fight;
    if(x.strangle && tot === 12){ c.lp = 0; return 'a natural 12: it strangles you to death.'; }
    if(x.vorpal && (tot === 6 || tot === 12)){ c.lp = 0; return `a ${tot}: it rips your brain out.`; }
    if(x.swallow && tot === 12){ c.lp = 0; return 'a 12: it swallows you whole.'; }
    if(x.kill12 && tot === 12){ c.lp = 0; return 'a 12: she kills you outright.'; }
    if(x.gold12 && tot === 12){ c.lp = 0; return 'a 12: you are transmuted into solid gold.'; }
    if(x.vamp && tot === 12){ F_(c).vampNext = 1; c.lp = 0; return 'a 12: he fangs you in the throat. You will lose 15 LIFE POINTS from your next incarnation.'; }
    if(x.spook && tot === 12){ f.para = 1; }
    if(x.rat && !f.ratBit){ f.ratBit = 1; f.ratFrom = num(f.rnd); }
    return null; },
  afterStrike(c, st, f, who, H){
    if(who === 'you' && f.atkD){ const v = lastSum(f); delete f.atkD;
      if(st.edge && (v === 5 || v === 7)){ c.lp = 0; H.say(c, `You roll ${v}: you lose your footing and fall over the edge.`); return; }
      const missed = /a miss/.test(f.last || '');
      if(liveF(f).some(x => x.hoop)){ f.mrow = missed ? num(f.mrow) + 1 : 0; if(f.mrow >= 3 && !f.egg){ f.egg = 1; f.list.push({i:f.list.length, n:'second Hoopberk', lp:35, lp0:35, hit:5, dmg:3, arm:0, hits:0, row:0}); H.say(c, 'Three misses in a row: the Hoopberk lays an egg, and a second Hoopberk hatches.'); } }
      if(f.monkKill){ c.lp = 0; H.say(c, 'Struck down by a bolt of lightning.'); return; } }
    for(const x of f.list) if(x.pm && !x.dead && x.lp >= 30){ x.dead = true; H.say(c, `The Pondifilous Maximus has ${x.lp} LIFE POINTS: like a good sport, he calls off the fight.`); }
    if(allyList(f).length){ syncAllies(c, f); if(f.tank && !fighting(f.tank)) pickTank(c, f, H); } },
  tankGone(c, f, H){ syncAllies(c, f); pickTank(c, f, H); },
  fightActs(c, st, f, H){ const o = [], dream = /^d\d/.test(c.g.sec);
    if(!dream && F_(c).dog && num(c.dogLP) > 5 && !allyList(f).some(a => a.k === 'dog')) o.push([`Set Clarence on them (${c.dogLP} LIFE POINTS)`, 'dog']);
    if(!dream && (c.liz || []).some(v => v > 0) && !allyList(f).some(a => /^liz/.test(a.k))) o.push([`Call your Lizard Men (${c.liz.filter(v => v > 0).length})`, 'liz']);
    if(!dream && hasC(c, 'green stone') && num(c.stone) > 0 && !f.ask && !allyList(f).some(a => a.k === 'dragon')) o.push([`Rub the green stone (${c.stone} ${c.stone === 1 ? 'call' : 'calls'} left)`, 'rub']);
    if(!dream && hasC(c, 'horrorgem')) o.push(['Throw the horrorgem', 'gem']);
    if(!dream && st.spooks) o.push(['If you have made a Spook Basher (the plans on page 206): three quick cracks', 'basher']);
    return o; },
  askRes(c, st, f, A_, v, d, H){ let r;
    if(A_.k === 'gd1'){ f.gd1 = v; ask(f, {k:'gd2', q:`The green stone: one die again, higher than ${v}`, n:1, hint:'Higher and it fights for you; otherwise it attacks you'}); H.say(c, `First die: ${v}.`); return; }
    if(A_.k === 'gd2'){ if(v > num(f.gd1)){ allyList(f).push({k:'dragon', n:'Green Dragon', lp:40, hit:6, flat:10, gold12:true}); joinNow(f, 'dragon'); pickTank(c, f, H); H.say(c, `${v} beats ${f.gd1}: the Green Dragon fights for you.`); }
      else { f.list.push({i:f.list.length, n:'Green Dragon', lp:40, lp0:40, hit:6, dmg:0, flat:10, gold12:true, arm:0, hits:0, row:0}); H.say(c, `${v} against ${f.gd1}: the Green Dragon attacks you, to the death.`); } }
    if(A_.k === 'gem'){ if(v >= 5){ for(const y of f.list){ y.lp = 0; y.dead = true; } H.say(c, `You roll ${v}: the horrorgem zaps everything you face.`); r = 'win'; } else { c.lp = 0; H.say(c, `You roll ${v}: the horrorgem blows up in your face.`); r = 'dead'; } }
    if(A_.k === 'basher'){ if(v >= 6){ for(const y of f.list) if(y.spook){ y.lp = 0; y.dead = true; } H.say(c, `You roll ${v}: the Spook Basher demolishes the Spooks.`); r = 'win'; } else { H.say(c, `You roll ${v}: not enough noise.`); r = 'turn'; } }
    nextAsk(f); return r; },
  allyOf(c, f, t){ const k = String(t).slice(5); return allyList(f).find(a => a.k === k && fighting(a)) || null; },
  allyStrike(c, st, f, t, x, H){ const a = book.allyOf(c, f, t); if(!a) return; const d = H.roll(2), v = H.sum(d); H.rec(a.n, d, 6, 0, `${a.hit} or more hits`);
    if(v < a.hit){ f.last = `${a.n} rolls ${v}: a miss.`; return; }
    if(a.gold12 && v === 12){ x.lp = 0; x.dead = true; f.last = `${a.n} rolls 12: ${x.n} is transmuted into solid gold.`; return; }
    const dm = a.flat ? a.flat : Math.max(0, v - a.hit + num(a.dmg) - num(x.arm)); x.lp = x.pm ? x.lp + dm : Math.max(0, x.lp - dm); f.last = `${a.n} rolls ${v}: ${x.n} ${x.pm ? 'gains' : 'loses'} ${dm} (${x.lp} ${x.pm ? 'now' : 'left'}).`; },
  sheetActs(c, fi, H){ const s = F_(c), o = [], idle = !fi && c.g && c.g.q[0] && c.g.q[0].t === 'choose';
    if(idle && hasC(c, 'Healing Wand')) o.push(['Use the Healing Wand (one die first: a 6 is fatal)', 'wand']);
    if(idle && hasC(c, 'white pill')) o.push(['Swallow the white pill (183)', 'pill']);
    if(!fi && hasC(c, 'Amulet of Sarabanda')) o.push(s.amuletOn ? ['Take off the Amulet of Sarabanda (carry it)', 'amuletOff'] : ['Wear the Amulet of Sarabanda', 'amuletOn']);
    if(!fi && hasC(c, 'plans for a Prehistoric Creep Machine') && !hasC(c, 'Prehistoric Creep Machine')) o.push(['I have made the Prehistoric Creep Machine (plans on page 207)', 'creep']);
    if(idle && hasC(c, 'green stone') && num(c.stone) > 0) o.push([`Rub the green stone, at 12 (${c.stone} ${c.stone === 1 ? 'call' : 'calls'} left)`, 'rub']);
    if(!fi && s.dog && num(c.dogLP) < 25 && num(c.pot) > 0) o.push(['Give Clarence a dose of Healing Potion', 'dogPot']);
    return o; },
  sheetRows(c){ const s = F_(c), r = [];
    if(s.dog) r.push(['Clarence', `${num(c.dogLP)} of 25 LIFE POINTS${num(c.dogLP) <= 5 ? ' (will not fight until healed above 5)' : ''}`]);
    if((c.liz || []).length) r.push(['Lizard Men', c.liz.map(v => `${v} LP`).join(', ')]);
    const M = []; if(num(c.stone) > 0 && hasC(c, 'green stone')) M.push(`green stone: ${c.stone} calls`); if(num(c.madN) > 0 && hasC(c, 'Minor Amulet of Destruction')) M.push(`MAD: ${c.madN} fights`); if(hasC(c, 'Amulet of Sarabanda')) M.push(s.amuletOn ? 'Amulet of Sarabanda worn' : 'Amulet of Sarabanda carried'); if(M.length) r.push(['Magic', M.join(', ')]);
    const st = []; if(s.rot) st.push('Fungoid Rot (a PERMANENT LIFE POINT each fight)'); if(s.fungoidD) st.push('fungoid disease (1 a section)'); if(s.astral) st.push(`Pathwalking: ${num(s.pw)} ${num(s.pw) === 1 ? 'path' : 'paths'}`); if(s.vampNext) st.push('the vampire\u2019s bite (15 less next incarnation)');
    if(st.length) r.push(['You', st.join(', ')]); return r; },
  fnTargets(x){ const SPH = ['120', '122', '124', '127', '129', '132', '137', '143'];
    const T = {village:PLACES.map(p => String(p[0])).concat(['60', '32', '17']), c163:['148', '110', '154', '111', '180', '189', '119'], acton:['9', '17', '60', '5', '7', '20', '30', '38', '42', '47', '51', '54', '58', '62', '67', '32'],
      gdOut:PLACES.map(p => String(p[0])).concat(['60', '32', '17']), wyrm32:['55', '99'], shield216:['118'], vamp149:['204'], keyRoll:SPH, keyGo:SPH, keyRoll2:SPH, keyGo2:SPH, astral:SPH, ast178:SPH.concat(['132', '215', '164', '205']), ast168:SPH.concat(['122', '120', '156']),
      ast125:SPH.concat(['144', '152', '120', '146']), force202:SPH.concat(['210', '192', '151']), koot:SPH.concat(['138', '133', '146']), dreamGo:['d2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10', 'd11', 'd12'], dead14:Object.values(SEQ).map(v => v[0]).concat(['2']), restart:Object.values(SEQ).map(v => v[0]).concat(['2']), lizKeep:[], pill:['183']};
    if(x.f === 'plan') return ADJ[x.at] || Object.keys(ROOMS);
    if((x.f === 'astral' || x.f === 'keyGo') && x.p) return SPH.concat(x.p.map(p => String(p[1])));
    return T[x.f] || []; },
  rulings:[{k:'r14', q:'After a death, when you start again at the start of a sequence, what do you keep?', why:'Section 14 lets you restart where the sequence began, but does not say what you carry; the rules for a repeat journey say treasure is lost unless you are told otherwise.', a:'Everything you carried', b:'Only EJ and your Dragonskin Jacket (treasure is lost)'},
    {k:'r16', q:'Honest Albert\u2019s numbers are not printed at 16. How does his fight go?', why:'16 gives the rules of the fight (he leaves if you fall below 15, runs if he falls to 15) but no LIFE POINTS, hit number or damage.', a:'30 LIFE POINTS, hits on 6, +3 with his club', b:'No fight: he storms off'},
    {k:'r34', q:'Can you leave Glastonbury from the map?', why:'The map on page 202 shows the Road to Tor, and the village sections say only to return to your map.', a:'Yes: by the Road to the Tor (32), or up Cadbury Hill to Camelot (17)', b:'Only where a section sends you'},
    {k:'r149', q:'The vampire butler\u2019s damage is printed as a bare \u2018+\u2019 at 149. What does he add?', why:'The number after the plus sign is missing in the book.', a:'Nothing: dice damage only', b:'+3'},
    {k:'r124', q:'At 124, where do the Kootbraker\u2019s paths go?', why:'124 prints south-east to 138 or more or less east to 133, but the picture on page 203 joins sphere C only to 138 and to 146 (and 146 says its path east goes to 124).', a:'South-east to 138, or west to 146, as the picture shows', b:'South-east to 138, or east to 133, as printed'},
    {k:'r163', q:'At 163, where does the northernmost door in the west wall go?', why:'The book prints 189, which is the brass figure on the Astral Plane; 154 says the door opposite the branch corridor is 180.', a:'To 180, the room with the purse', b:'To 189, as printed'},
    {k:'r178', q:'At 178, where does the path west go?', why:'The book prints 164, which is the Waiting Room in Camelot; the sphere at 215 has the path east to 178.', a:'To 215', b:'To 164, as printed'},
    {k:'r216', q:'At 216, do you need the Universal Key to open Uther\u2019s case?', why:'Kran says at 174 that you cannot open Pendragon\u2019s box without the Universal Key, but 216 never asks for it.', a:'No: 216 as printed', b:'Yes: without the Key the case stays shut'},
    {k:'rAlly', q:'When Clarence, the Green Dragon or your Lizard Men fight for you, whom do your enemies strike?', why:'9 says Clarence may be killed in a fight, but the book does not say how enemies divide their blows.', a:'The first companion still fighting, while it lasts', b:'Only you'},
    {k:'rD5', q:'The dragon\u2019s egg in the Dreamtime doubles your LIFE POINTS. Past your starting total?', why:'The rules say LIFE POINTS cannot be restored above your starting total except through EXPERIENCE.', a:'No: doubled, up to your starting total', b:'Yes: doubled, whatever the total'}],
  pdfPage(sec, np){ const k = String(sec); const n = PG[k] || PG[k.replace(/b$/, '')] || (/^d/.test(k) ? 99 : k === 'win' ? 95 : PG.start); return Math.min(np || 999, n); }
};
window.BOOKS.gq6 = book;
})();
