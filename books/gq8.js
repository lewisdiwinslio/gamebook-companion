/* J. H. Brennan, Legion of the Dead (GrailQuest 8, 1987). Sections 1 to 237, Cody's Net Spell, PIP TRIUMPHANT, the
   Dreamtime (d2 to d12), the castle map (86), the dungeon map (93) and the village map (106).
   Magic from Pip's Combined First and Second Spellbooks.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy. Steps run by gqg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const PG={"1":3,"2":4,"3":5,"4":6,"5":7,"6":8,"7":9,"8":9,"9":10,"10":10,"11":11,"12":12,"13":12,"14":12,"15":13,"16":13,"17":13,"18":14,"19":14,"20":15,"21":16,"22":16,"23":16,"24":16,"25":17,"26":17,"27":18,"28":18,"29":19,"30":19,"31":19,"32":20,"33":20,"34":20,"35":20,"36":21,"37":22,"38":22,"39":22,"40":23,"41":24,"42":24,"43":24,"44":24,"45":25,"46":25,"47":26,"48":26,"49":26,"50":26,"51":27,"52":27,"53":27,"54":28,"55":28,"56":28,"57":29,"58":29,"59":30,"60":30,"61":31,"62":31,"63":32,"64":32,"65":33,"66":33,"67":34,"68":34,"69":34,"70":35,"71":36,"72":36,"73":36,"74":37,"75":37,"76":38,"77":38,"78":38,"79":39,"80":39,"81":39,"82":39,"83":40,"84":41,"85":41,"86":41,"87":42,"88":42,"89":43,"90":43,"91":44,"92":44,"93":45,"94":45,"95":46,"96":46,"97":47,"98":47,"99":47,"100":48,"101":48,"102":48,"103":50,"104":50,"105":50,"106":51,"107":51,"108":52,"109":52,"110":53,"111":53,"112":53,"113":53,"114":54,"115":54,"116":55,"117":55,"118":55,"119":56,"120":56,"121":56,"122":57,"123":57,"124":58,"125":58,"126":58,"127":59,"128":60,"129":60,"130":60,"131":60,"132":60,"133":61,"134":63,"135":64,"136":64,"137":64,"138":65,"139":65,"140":65,"141":66,"142":66,"143":67,"144":68,"145":68,"146":68,"147":69,"148":69,"149":69,"150":69,"151":70,"152":70,"153":70,"154":71,"155":71,"156":71,"157":71,"158":72,"159":73,"160":73,"161":73,"162":74,"163":74,"164":74,"165":75,"166":75,"167":76,"168":76,"169":76,"170":76,"171":76,"172":77,"173":77,"174":77,"175":78,"176":78,"177":78,"178":78,"179":79,"180":79,"181":80,"182":80,"183":80,"184":81,"185":82,"186":82,"187":82,"188":83,"189":83,"190":84,"191":84,"192":84,"193":85,"194":85,"195":85,"196":86,"197":86,"198":87,"199":88,"200":88,"201":89,"202":89,"203":90,"204":91,"205":91,"206":91,"207":92,"208":92,"209":93,"210":93,"211":94,"212":94,"213":95,"214":95,"215":96,"216":96,"217":96,"218":97,"219":98,"220":98,"221":98,"222":98,"224":99,"225":99,"226":99,"227":99,"228":100,"229":100,"230":101,"231":102,"232":102,"233":102,"234":103,"235":103,"236":105,"237":105,"223":98}; PG.start = 3;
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
const WAKE = [fn('dreamBack')];
const once = (k, ...s) => iff('!f:got_' + k, [flag('got_' + k), ...s], []);
const HURT = (q, n, why, mult) => [roll(q, n, [], {k:'hurt', luck:false}), fn('lossK', {k:'hurt', why, mult:mult || 1})];
const MAP8 = ch('Your map.', ['North, to the brimstone lake, at 5', 5], ['East, to the cavern entrance, at 12', 12], ['The weird rock formation, at 17', 17], ['South, to the black tents, at 22', 22], ['The river, at 27', 27]);
const MAP36 = q => ch(q || 'South of the river.', ['Take the moored boat north across the river, at 47', 47], ['East, to the forest, at 41', 41], ['Climb either hill, at 50', 50], ['The cliff to the west, at 54', 54], ['South through the valley, at 59', 59]);
const PLAIN = (q, skip) => ch(q || 'The plain.', ...[['The village, at 61', 61], ['The cliffs, at 68', 68], ['Chase the wild horses, at 72', 72], ['Walk south, at 77', 77]].filter(o => !(skip || []).includes(o[1])));
const AFTER_BOAT = ch('The boat folds up into your backpack.', ['The cavern entrance, at 12', 12], ['The weird rock formation, at 17', 17], ['The encampment, at 22', 22], ['The river, at 27', 27]);
const SHAPES = (to) => [roll('How many shapes you touched: two dice, take off 2, halve and round up', 2, [], {k:'shp', luck:false}), fn('shapes', {to:String(to)})];
const CAVE46 = ch('The cave.', ['The left-hand crawlspace, at 53', 53], ['The right-hand crawlspace, at 60', 60], ['Climb back down', [roll('Climbing down: two dice, 5 or more', 2, [[2, 4, [lp(-7, 'the fall'), to(36)]], [5, 12, [to(36)]]], {luck:false})]]);
const VILLAGE = [to(106)];
const CASTLE = [fn('castle')];
const DUNGEON = [fn('dungeon')];
const ITEMS2 = ['Artificial Aardvark', 'Axe', 'Apple pie', 'Book', 'Bolas', 'Cup (tin, painted white)', 'Crown (tin, painted gold)', 'Draughtboard', 'Erector set', 'Easel', 'Fingerstall', 'Glass rod', 'Hacksaw', 'Iron bar', 'Jumping bean (Mexican)', 'Jellybaby (British)', 'Koala bear (stuffed)', 'Leather gauntlets', 'Miniature mounted portrait of King Arthur', 'Nails (1 lb bag)', 'Orange paint (1 tin)', 'Pear-shaped paperweight', 'Quantum caterpillar', 'Rope (50 foot coil)', 'Saw', 'Tripwire (almost invisible)', 'Vorpal safety pin', 'Waterskin (full)', 'Wineskin (full)', 'Whiskeyskin (full)', 'Xylophone', 'Zip fastener (primitive)'];

/* Cody's Net Spell */
def('start', note('THE DEATH OF MERLIN. Cody, Merlin\u2019s apprentice, calls you with the Net Spell: Merlin is dead, and the Legion of the Dead is marching on Avalon.'), ch('Do you know the rules of GrailQuest?', ['Yes: turn to 1', 1], ['No: turn to 3', 3]));
def(3, note('Cody\u2019s rules: LIFE POINTS on the card at the back, rolled up to three times (only once after a death); combat; magic from Pip\u2019s Combined First and Second Spellbooks.'), to(1));
def(1, note('The Net Spell: Merlin\u2019s house, and Cody with a crystal ball. She hands you EJ: \u2018Collect your gear and go. You\u2019re a magnet for them now.\u2019'), to(2));
def(2, note('A room of broken weapons and junk. EJ: you can carry only six items, or you can\u2019t fight properly.'), {t:'shop', g:0, max:6, q:'Choose your six items', done:'I have my six'}, to(4));
def(4, note('Out through the door: not Avalon. A Thing outside the door that eats whatever comes through.'), fight([{n:'the Thing', lp:20, hit:6, dmg:3, id:'thing4'}], {note:'20 LIFE POINTS, and fangs for +3.', win:10}));
def(10, note('A barren rocky plain of brimstone, red clouds, fumaroles; the door is gone, one way only. EJ will explain.'), to(6));
def(6, note('EJ\u2019s story: Merlin dead, the Legion of the Dead seen at Hadrian\u2019s Wall and marching south through Scotland; this is Scotland, says EJ. And Merlin is leading the Legion.'), note('There\u2019s a map of your surroundings at 8.'), to(8));
def(8, note('Cliffs to the west; east a cavern entrance and, beyond, a weird rock formation; north a brimstone lake; south a broad river, with black tents north of it.'), MAP8);
def(5, note('The brimstone lake, a metal rowboat, and a beautiful young woman chained to the oars. She rows to shore: \u2018Use your sword to break these chains.\u2019'), ch('The chains.', ['Cut her chains, at 9', 9], ['Refuse, at 7', 7]));
def(7, note('She leaps from the boat and sinks beneath the lake. You have the boat: it folds up small enough for your backpack.'), once('boat', item('folding boat')), AFTER_BOAT);
def(9, note('Claang! She becomes a squat leathery creature with bat\u2019s wings: \u2018Sucker!\u2019'), fight([{n:'the creature', lp:25, hit:6, id:'sucker9', bite2:true}], {note:'25 LIFE POINTS; a poison bite on 11 or 12 doubles the damage.', win:[once('boat', item('folding boat')), AFTER_BOAT]}));
def(12, note('The cavern entrance looks more and more like a cunning painting of one on a towering rock.'), ch('The cavern.', ['Try going in, at 16', 16], ['Poke it with EJ, at 18', 18], ['Ignore it: the map at 8', 8]));
def(16, lp(-5, 'walking into a painted rock'), to(23));
def(18, note('EJ goes two-dimensional, like a drawing of a sword: for the next two fights he needs 8 to hit and takes 1 off your damage.'), count('ej2d', 2), ch('The painted cavern.', ['Try to enter, at 16', 16], ['Back to the map at 8', 8]));
def(23, note('You have gone two-dimensional: a drawing of an adventurer, who can move about the painting of a cave.'), ch('In two dimensions.', ['Risk it, at 28', 28], ['Slide back out of the entrance, at 21', 21]));
def(21, lp(-5, 'turning three-dimensional again'), ch('Outside the cavern entrance.', ['Back into the cave, at 16', 16], ['Another destination on the map at 8', 8]));
def(28, note('Flat passageways north, south and east, and a drawing of a small dragon sliding towards you.'), ch('The drawn dragon.', ['Tackle it, at 31', 31], ['Leave the way you came, at 21', 21]));
def(31, fight([{n:'drawing of a dragon', lp:25, hit:6, dmg:3, id:'dragon31'}], {note:'25 LIFE POINTS, teeth +3; no fire in two dimensions.', win:33}));
def(33, ch('Which way along the drawn passages?', ['North, to 35', 35], ['East, to 38', 38], ['South, to 40', 40]));
def(35, note('A drawing of a Welsh salamander: \u2018Don\u2019t trust the Lady of the Lake.\u2019 Out through a slit, on a hillside above the brimstone lake.'), lp(-5, 'turning three-dimensional again'), ch('The hillside.', ['Down to the brimstone lake, at 5', 5], ['Back to the map at 8', 8]));
def(38, note('Drawings of bats: \u2018At the Gate to Hell, if you\u2019re not careful.\u2019 Out by the rock formation.'), lp(-5, 'turning three-dimensional again'), ch('Near the rock formation.', ['Examine it, at 17', 17], ['Back to the map at 8', 8]));
def(40, note('A parchment across the passage: TAOB YB OG, EFIL RUOY EULAV UOY FI. Out on the sandy bank of the river.'), lp(-5, 'turning three-dimensional again'), to(27));
def(17, note('Lava twisted into soldiers frozen in agony; they seem to be watching you, and muttering.'), ch('The rock formation.', ['Examine it close up, at 11', 11], ['Find what lies east of it, at 15', 15], ['Another destination on the map at 8', 8]));
def(11, note('A shape like a giant dwarf with sword and shield grins at you. A trick of the light.'), ch('Touch one?', ['Touch one, at 13', 13], ['East of the formation, at 15', 15], ['Back to the map at 8', 8]));
def(13, note('You chip at a sample with EJ: it leaps at you. You get the first blow.'), fight([{n:'giant rock dwarf', lp:30, hit:5, dmg:2, arm:2, id:'rockdwarf', stiff:true}], {first:'you', note:'30 LIFE POINTS, strikes on 5, +2; his shield takes 2 off your damage. He is stiff: every third round he needs 8 to hit you.', win:[ch('Next.', ['East of the formation, at 15', 15], ['Back to the map at 8', 8])]}));
def(15, note('East of the formation, a vast chasm; the formation is a rough ring with one narrow opening.'), ch('Beyond the formation.', ['A closer look at the chasm, at 19', 19], ['Squeeze into the center, at 24', 24], ['Touch the rocks, at 13', 13], ['Back to the map at 8', 8]));
def(19, note('Seventeen miles down; you nearly fall in; then a tentacle round your ankle: a chasm kraken.'), fight([{n:'chasm kraken', lp:25, hit:6, id:'kraken', drag11:true}], {note:'25 LIFE POINTS; on 11 or 12 it drags you over the edge to your death.', win:25}));
def(25, note('In the kraken\u2019s stomach: a polished ivory cube of magic. Each of its six sides restores a double dice roll of LIFE POINTS, once.'), once('cube', item('ivory cube'), count('cube', 6)), ch('Next.', ['Squeeze into the rock formation, at 24', 24], ['Touch the rocks, at 13', 13], ['Back to the map at 8', 8]));
def(24, note('Squeezing in, you touch the weird shapes.'), ...SHAPES(29));
def(32, note('Squeezing out, you touch the weird shapes.'), ...SHAPES(8));
def(29, note('The center of the formation: a closed gateway, wrought iron over the top: HADES. The back is the same as the front.'), ch('The Gate to Hell.', ['Go through, at 37', 37], ['Squeeze back out, at 32', 32]));
def(37, note('Through the gate: somewhere else. Do you really want to walk into Hades?'), ch('The final step.', ['Take it, at 45', 45], ['Slam the gate and squeeze out, at 32', 32]));
def(45, note('A rickety signpost: HADES north, SCOTLAND south. The gateway vanishes, the signpost crumbles.'), to(36));
def(22, note('An encampment of black yurts, deserted; a cooking pot overturned on warm ashes.'), ch('The encampment.', ['The cooking pot, at 20', 20], ['Search the tents, at 26', 26], ['Down to the river, at 27', 27], ['Back to the map at 8', 8]));
def(20, note('A head in the pot, hiding: \u2018What you need is the amulet of Knar. Divide 30 by a half, add ten, and go to the section indicated.\u2019 It falls asleep.'),
  secret('If you have worked it out, turn to the section', 70, [ch('Otherwise.', ['Search the tents, at 26', 26], ['Back to the map at 8', 8])]));
def(26, note('The yurts of a vanished tribe, and a diary: lost in a sandstorm, camped by the great river, none daring to brave its deadly minnows, seeking a way to cross. It ends: aaargh klunk splat gurgle!'), ch('Next.', ['The river, at 27', 27], ['Consult the map at 8', 8]));
def(27, note('A very wide, slow river, shallow near the edge; mist hides the southern bank.'), ch('The river.', ['Wade across, at 30', 30], ['Swim, at 34', 34], ['Sail across in your boat, at 39', 39, 'has:folding boat'], ['Back to the map at 8', 8]));
def(30, die('Stuck in the mud, eaten by piranha.'));
def(34, die('The water boils.'));
def(39, note('The folding boat carries you through the hot water to the southern shore; the mist now hides the north.'), to(36));
def(70, note('A flash, a thunderclap: \u2018Who dares disturb the sleep of Knar?\u2019 A bald club-wielding giant sets his amulet down behind him: \u2018Over my dead body.\u2019 EJ won\u2019t come out of his scabbard.'), ch('Knar.', ['Fight him without EJ, at 81', 81], ['\u2018Sorry, wrong section\u2019: back to the map at 8', 8], ['Back to the tents, at 26', 26]));
def(81, fight([{n:'Knar', lp:50, hit:5, dmg:4, id:'knar'}], {you:{hit:6, noWeapons:true}, note:'50 LIFE POINTS, strikes on 5, +4 with his bonker. Without EJ you need 6, with no extra damage.', win:88}));
def(88, note('Knar dissolves: his bonker (too big), a bottle of BEST FRENCH MEDICINAL BRANDY with four slugs (each restores you to full LIFE POINTS, but you are drunk and miss every third blow in your next combat), and the Amulet of Knar.'), once('knar', item('Amulet of Knar'), count('brandy', 4), roll('The Amulet\u2019s charges: two dice, doubled', 2, [], {k:'knarN', luck:false}), fn('knarCharges')), to(20));

/* south of the river */
def(36, note('The river to the north, a boat moored on this shore; two heather-covered hills with a valley south between them; a dense forest east; a high cliff west.'), MAP36());
def(47, note('The undertow drives the boat north through the fog; you are thrown on your head on the far shore.'), to(8));
def(41, note('An old, dense, silent pine forest; a woodsman\u2019s trail east.'), ch('The forest.', ['Take the trail, at 48', 48], ['Back to your map at 36', 36]));
def(48, note('The trail splits in three.'), iff('f:castleGone', [note('(The castle in the forest is gone: a few large stones mark its site.)')], []), ch('The fork.', ['North, to 42', 42], ['South, to 52', 52], ['East, to 62', 62], ['West out of the forest, to 36', 36]));
def(42, note('Out of the forest on the bank of the broad river, mist over the far side.'), ch('The river bank.', ['Wade, at 30', 30], ['Swim, at 34', 34], ['Back into the forest, to 48', 48], ['Follow the river west, to 36', 36]));
def(52, note('A brook, a pool in a clearing, and a solitary wolf drinking, which ignores you.'), ch('The wolf at the pool.', ['Back to 48', 48], ['Drink, at 44', 44], ['Attack the wolf, at 49', 49]));
def(44, note('The water tastes of cherry cola, and restores you to full LIFE POINTS.'), fn('fullLP'), fn('poolSkin'), to(48));
def(49, note('The wolf dodges with a howl that brings the pack.'), roll('How many wolves: two dice', 2, [], {k:'wolfN', luck:false}), fn('wolves'));
def(51, note('You drink at the pool: full LIFE POINTS.'), fn('fullLP'), fn('poolSkin'), to(48));
def(62, iff('f:castleGone', [note('The clearing: only a few large stones mark where the castle stood.'), to(48)], [note('A huge clearing and a dark, ancient castle: no guards, a dried moat, no roads out.'), ch('The castle.', ['Approach it, at 57', 57], ['Back to 48', 48])]));
def(57, iff('f:castleGone', [note('Only a few large stones mark where the castle stood.'), to(48)], [note('A castle shaped like a human head, its mouth the main entrance.'), ch('The skull-shaped castle.', ['Straight into the mouth, at 65', 65], ['Round the back, at 69', 69], ['Back to 48', 48])]));
def(65, note('Each step forward the castle is new and guarded; each step back, a ruin. \u2018Are you coming in or not?\u2019'), ch('The illusory castle.', ['Go in, at 76', 76], ['Round the back, at 69', 69], ['Back to 48', 48]));
def(69, note('From the back it is a facade over rat-infested rubble, empty.'), ch('The ruin.', ['Step inside, at 80', 80], ['Go in the front, at 65', 65], ['Back to 48', 48]));
def(80, lp(-10, 'the fall through the rubble'), to(87));
def(76, note('The Castle of Regnum Piscator, the Fisher King: \u2018Since it doesn\u2019t exist, you can\u2019t get killed in it.\u2019'), flag('castleIn'), to(86));
def(86, iff('f:castleIn', [unflag('castleIn'), note('The castle map (page 41 of your book): you start at the drawbridge, into the courtyard.'), to(92)], CASTLE));
def(87, note('A dank stone corridor under the ruin, lit only by the hole you fell through.'), ch('Under the castle.', ['Climb back out, to 57', 57], ['Explore, at 93', 93]));
def(93, note('The dungeon map: use it to explore, one place at a time.'), ...DUNGEON);
def(50, note('From the summit: the river and the mist north; north-east the forest with an ancient castle at its heart; the valley south forks, the south-western pass safe to the plain, the south-eastern blocked by landslides.'), to(36));
def(54, note('A sheer cliff, and a cave mouth about twenty-five feet up.'), ch('The cliff.', ['Climb to the cave, at 43', 43], ['Back to 36', 36]));
def(43, roll('Climbing: two dice, 5 or more', 2, [[2, 4, [lp(-7, 'the fall'), to(54)]], [5, 12, [to(46)]]], {luck:false}));
def(46, note('A cave with a feline reek, small bones, and two low crawlspaces into the cliff.'), CAVE46);
def(53, note('A wildcat\u2019s green eyes in the crawlspace; no room to use EJ.'), fight([{n:'wildcat', lp:20, hit:6, dmg:1, id:'wildcat'}], {you:{hit:6, noWeapons:true}, note:'20 LIFE POINTS, claws +1. With your bare hands you need 6, no extra damage.', win:58}));
def(58, note('A small wooden door painted with a water-lily, tingling with magic, and a note: a lily doubling every day covers Loch Tipsy in sixty days; what day is it half covered? Add sixteen.'),
  secret('If you have worked it out, turn to the section', 75, [note('Back to the cave.'), to(46)]));
def(75, note('The door shatters: a chamber of loot, a jade statue of a fat cross-eyed woman chewing a thighbone, and a scrap of threadbare carpet in the corner.'), ch('The loot.', ['Help yourself to the gold and jewels, at 85', 85], ['Take the jade statue, at 95', 95], ['The scrap of carpet, at 105', 105]));
def(85, gold(72344, 'shovelled into every pocket'), note('Back along the crawlspace to the cave.'), ch('Heavily laden.', ['Explore the other crawlspace, at 60', 60], ['Leave the cave, at 91', 91]));
def(91, roll('Climbing down laden with gold: two dice, 7 or more', 2, [[2, 6, [lp(-15, 'the fall'), to(36)]], [7, 12, [to(36)]]], {luck:false}));
def(95, note('The jade statue springs to life and belabors you with the thighbone.'), ch('The fat lady.', ['Fight her to the death, at 110', 110], ['Run like mad, at 120', 120]));
def(105, note('A green flash turns all the gold to slag; the carpet streaks from your hand: a flying carpet.'), once('carpet', item('flying carpet')), to(46));
def(60, note('South along the crawlspace to an east-west corridor built of human bones and skulls: an iron-clad door east, a bone staircase west.'), ch('The bone corridor.', ['Back down the crawlspace, to 46', 46], ['The door, at 64', 64], ['Climb the staircase, at 56', 56]));
def(56, note('Your foot goes through a bone step. At the top, a door guarded by two skeletons in Roman armor with a vulture standard: CAESAR ET SUM JAM FORTE, and L.O.D. They attack only if you try to pass.'), ch('The skeleton guards.', ['Back down: the other door, at 64', 64], ['Back by the crawlspace to 46', 46], ['Tackle them, at 71', 71]));
def(71, fight([1, 2].map(i => ({n:`skeleton legionary ${i}`, lp:30, hit:6, dmg:2, id:'legion71_' + i})), {note:'30 DEATH POINTS each, rusty swords +2.', win:82}));
def(82, note('A magic door: you lift it, if you know how much it weighs. Ten pounds, plus half its weight. Multiply the pounds by ten, halve it, and go to that section.'), secret('If you have worked it out, turn to the section', 100, [note('Back down the bone stairs.'), ch('Next.', ['The other door, at 64', 64], ['Back to the cave at 46', 46])]));
def(64, note('The iron-clad door at the end of the bone corridor.'), ch('The door.', ['Knock politely, at 67', 67], ['Kick it in, at 74', 74]));
def(67, note('A hand drags you in: the Poetic Fiend, in execrable rhyme.'), ch('The Fiend\u2019s grip.', ['Bite the hand, at 79', 79], ['A judo throw, at 89', 89], ['Stand still, at 99', 99]));
def(74, note('The door falls in: the Poetic Fiend seizes you, in execrable rhyme.'), ch('The Fiend\u2019s grip.', ['Bite the hand, at 79', 79], ['A judo throw, at 89', 89], ['Stand still, at 99', 99]));
def(79, die('The Fiend tears your throat out.'));
def(89, die('Thrown down the corridor, with a chunk of your throat in his teeth.'));
def(99, note('\u2018Not a word.\u2019 He points to a small cupboard.'), ch('The cupboard.', ['Refuse, at 111', 111], ['Climb in, at 121', 121]));
def(111, note('He slings you back into the corridor and slams the door.'), to(64));
def(121, note('In the cupboard, safe from LODIS (the Legion of the Dead Intelligence Service): SPOOKS GO HOME on the wall. \u2018I have composed a special Battle Ode.\u2019'), ch('The Battle Ode.', ['Listen, at 140', 140], ['EM EES T\u2019NAC UOY: slip out and climb the staircase, at 56', 56], ['Slip out and back down the crawlspace to 46', 46]));
def(140, note('The worst poem ever composed. Recite it perfectly when you meet the Legion of the Dead and you are immune to magic that would kill you outright (not to damage).'), flag('ode'), ch('Farewell to the Fiend.', ['Back down the crawlspace to 46', 46], ['Climb the staircase, at 56', 56]));
def(100, note('A deserted barracks: bunks, a table, empty lockers, old boots, a cracked sword.'), ch('The barracks.', ['Search it thoroughly, at 115', 115], ['The downstairs door, at 64', 64], ['Back by the crawlspace to 46', 46]));
def(115, note('In a locked locker: the Legion\u2019s marching orders, sealed with the vulture and BRUTUS ET ERAT, in code (each letter one on). Signed General Merlin.'), flag('orders'), ch('Next.', ['The downstairs door, at 64', 64], ['Back by the crawlspace to 46', 46]));
def(110, note('\u2018Have at me nothing!\u2019 Long pointed canines: a jade vampire.'), fight([{n:'Jade Vampire', lp:30, hit:5, dmg:1, id:'jadevamp', jade3:true}], {note:'30 LIFE POINTS, strikes on 5, +1 with the thighbone. Three successful hits in a row and you lose 2 LIFE POINTS every new section to the end of the adventure.', win:129}));
def(129, gold(20000, 'the jade, in pieces'), note('The statue shatters into pieces you can carry: 20,000 gold pieces of jade.'), to(46));
def(120, note('You break the sound barrier; the roof falls in on the fat lady and the gold.'), to(46));

/* the valley, the plain, the village of Ochnatoberlochnaburry */
def(59, note('An old river valley south between the hills, forking south-west and south-east.'), ch('The fork.', ['South-west, to 55', 55], ['South-east, to 63', 63]));
def(63, die('An avalanche of earth and rock.'));
def(55, note('The pass opens on a broad plain: wild horses south-east, towering cliffs west, a glint of water far south, a crude village east at the foot of the northern hills.'), PLAIN('Spoiled for choice.'));
def(68, note('Cliffs too sheer for spiders. A gigantic face carved near the top, with a speech bubble: DAED EHT FO NOIGEL: NOIRUTNEC TSRIF DENGIS. ERAD UOY FI WOLLOF. NOLAVA EKAT DNA EMOH WEN RUO HSILBATSE OT HTUOS OG EW'), PLAIN('Westward is barred.', [68]));
def(72, note('You creep up on the wild horses; they gallop off giggling.'), roll('The chase: two dice. 2 to 4 hopeless, 5 to 7 roll again, 8 to 12 you catch up', 2, [[2, 4, [PLAIN('The horses have gone.', [72])]], [5, 7, [to(72)]], [8, 12, [to(83)]]], {luck:false}));
def(77, note('Trudge, trudge: month after famished month, and the water no nearer.'), lp(-25, 'the endless plain'), note('Somehow you are right back near the exit of the northern pass.'), PLAIN('Back where you started.'));
def(83, note('A horse laughed so much it fell over: Cecil, who talks (only English). \u2018I can give you a lift south.\u2019'), ch('The talking horse.', ['Ride south, at 90', 90], ['Walk south, at 77', 77], ['The village, at 61', 61], ['The cliffs, at 68', 68]));
def(61, note('A dozen bearded, kilted, whiskey-sodden men with bagpipes: \u2018Is it the MacPip? Will ye be payin\u2019 a visit tae Ochnatoberlochnaburry?\u2019'), ch('The delegation.', ['Visit the village, at 66', 66], ['Tell them you won\u2019t, at 73', 73]));
def(73, note('\u2018Insult our puir little Ochnatoberlochnaburry, would ye?\u2019 They are too drunk to fight properly.'), roll('Surviving the drunks: two dice, 8 or more', 2, [[2, 7, [die('The kilted contingent.')]], [8, 12, [to(84)]]], {luck:false}));
def(84, note('You pick your way over the fallen (dead drunk, not dead).'), fn('r84'));
def(66, note('From behind a hillock, the MacHoot himself, Pogolfit champion: \u2018Dinna ye ken no mon passes intae Ochnatoberlochnaburry wi\u2019oot a wrassle wi the MacHoot?\u2019'),
  fight([{n:'the MacHoot', lp:35, hit:5, id:'machoot', koAt:9, pin12:true}], {fr:false, koBelow:10, wrestle:true, you:{hit:6, noWeapons:true}, note:'A wrestle: 35 LIFE POINTS, grapples on 5. Without EJ you need 6, dice damage only. Below 10 LIFE POINTS ends it for either of you; nobody dies; a natural 12 from you pins him.', win:[fn('wrestleEnd'), to(78)], ko:[fn('wrestleEnd'), note('You lose the wrestle: not into the village this time.'), PLAIN('Not this time.', [61])]}));
def(78, note('\u2018A guid sporting contest!\u2019 The MacHoot pipes you in, the delegation singing of MacPip.'), to(106));
def(106, note('The worst laid out village you have ever seen. Its map (page 51 of your book): go anywhere shown on it.'), fn('village'));
def(134, note('A ducking stool on a scummy duckpond, and Widow Wobbly in a yellow apron with a tray of doughnuts: they ducked her day before yesterday, after thirty-eight villagers, a herd of cattle and a carthorse dropped dead. Six chocolate, six cream. \u2018Want one?\u2019'),
  ch('Widow Wobbly\u2019s doughnuts.', ['Munch a doughnut, at 162', 162], ['Refuse politely, at 169', 169], ['Take one for later, at 177', 177]));
def(162, note('Delicious, and no poison. \u2018Have one more for the road: chocolate or cream, not both.\u2019'), ch('Your doughnut for the road.', ['Chocolate', [item('chocolate doughnut'), ...VILLAGE]], ['Cream', [item('cream doughnut'), ...VILLAGE]]));
def(177, note('You save one for later.'), ch('Which one?', ['Chocolate', [item('chocolate doughnut'), ...VILLAGE]], ['Cream', [item('cream doughnut'), ...VILLAGE]]));
def(169, note('Your diplomatic refusal earns a karate drop-kick: she is a black belt, tenth dan.'), lp(-8, 'Widow Wobbly\u2019s drop-kick'), fight([{n:'Widow Wobbly', lp:25, hit:4, dmg:2, id:'widow'}], {note:'25 LIFE POINTS, strikes on 4, +2.', win:[note('You throw her in the duckpond.'), ...VILLAGE]}));
def(126, note('The forge: Smith the smith is making an armored kilt, sporran and tartan breastplate. He knows nothing of the Legion but the Widow Wobbly; he will give the armor to the first who beats him at strength or answers his riddle.'), ch('The armor.', ['A test of strength, at 146', 146], ['His riddle, at 155', 155]));
def(146, note('He bonks you on the head first: 5 PSEUDO LIFE POINTS.'), fn('smith'));
def(155, note('\u2018A farmer had a flock of a hundred sheep and all but seventy-four strayed away: how many would he have left?\u2019 Add the original hundred and go to that section.'), secret('Your answer', 174, [...VILLAGE]));
def(174, note('\u2018Stronger than you look!\u2019 An armored breastplate, kilt and sporran: it takes the first 3 points of any damage against you, magical damage included, so even a death spell leaves you 3 LIFE POINTS.'), once('armor', item('armored kilt')), ...VILLAGE);
def(151, note('The kirk, in its own graveyard, its door ajar.'), ch('The kirk.', ['The graveyard, at 182', 182], ['Enter the kirk, at 191', 191]));
def(191, note('A saint with two haloes blesses you: every LIFE POINT restored. \u2018Keep out of the graveyard.\u2019'), fn('fullLP'), ...VILLAGE);
def(182, note('Funny epitaphs; a chill hand: the verger. Then \u2018Good gracious, what\u2019s that?\u2019 and fangs: a vampire verger, with surprise.'), fight([{n:'vampire verger', lp:20, hit:6, id:'verger', run3:true}], {first:'foe', note:'20 LIFE POINTS, needs 6. He has the first strike by surprise. Three successful strikes in a row (not counting the surprise) and he drains every drop of your blood.', win:198}));
def(198, note('His stolen dog-collar: STOLEN FROM THE REAL VICAR WHO WISHES THE WEARER NO ILL WILL. You try it on; it snaps round your throat.'), roll('The collar: two dice, above 4', 2, [[2, 4, [to(211)]], [5, 12, [to(205)]]], {luck:false}));
def(205, note('The collar eases but stays on: the Protection of the Anointed for the rest of the adventure. Before a fight, two dice: 10, 11 or 12 and the enemy will not fight an Anglican vicar, as if you had won.'), flag('anointed'), to(151));
def(211, note('Strangled, you swing EJ at your own neck.'), roll('The blow: two dice, 5 or more hits the collar', 2, [[2, 4, [to(222)]], [5, 12, [to(217)]]], {luck:false}));
def(217, note('EJ slits off the collar without grazing you.'), ch('Next.', ['Back to the kirk, at 151', 151], ['Back to the village map', [...VILLAGE]]));
def(222, die('EJ slices off the collar, and your head.'));
def(163, note('Thatched cottages, honeysuckle, occupants drunk on the moonshine from a still out back.'), ch('The moonshine.', ['Sample it, at 185', 185], ['Leave it alone', [...VILLAGE]]));
def(185, note('Glug. Ping! Moonshine: you are blind. You can hit only on every THIRD roll in a fight, whatever the dice, until you throw a double 6: one check each time you leave a section.'), fn('alcohol'), flag('blind'), ...VILLAGE);
def(180, note('The tavern, CLOSED by order of the Temperance Society; revelry and whiskey fumes inside.'), ch('The tavern.', ['Go in for a scoop, at 196', 196], ['Join the Temperance Society, at 201', 201], ['Back to the village map', [...VILLAGE]]));
def(196, note('A ball of malt, tossed back like a bad Western hero. \u2018In here it\u2019s drink or fight, the noo.\u2019'), fn('alcohol'), ch('Drink or fight.', ['Keep drinking, at 203', 203], ['Fight while you can, at 207', 207]));
def(203, note('Another ball of malt, and another; unconsciousness.'), fn('alcohol'), roll('Where you wake: two dice', 2, [[2, 4, [to(189)]], [5, 7, [to(200)]], [8, 10, [to(151)]], [11, 12, [to(55)]]], {luck:false}));
def(207, note('You punch the barman; a Wild West brawl. Slip out the back.'), ...VILLAGE);
def(201, note('The Temperance secretary hands you a membership card: carry it at all times and never touch alcohol, or it explodes and blows your head off.'), once('card', item('Temperance card')), ...VILLAGE);
def(189, note('Castle MacHoot, one room with battlements. Mrs MacHoot, Laird of the Castle, with talking bagpipes; she belabors you with them.'), ch('Mrs MacHoot.', ['Get back to the village map', [...VILLAGE]], ['Fight back, at 202', 202]));
def(202, note('EJ surrenders; she makes you a cup of tea: drink it now or later, for full LIFE POINTS once or a double dice roll three times. The bagpipes: \u2018Feed the ducks.\u2019'), once('tea', count('tea', 1)), ...VILLAGE);
def(230, note('GENERAL STORE AND BAKERY, Prop. W. Wobbly: shut. GONE TO FEED THE DUCKS. BACK SOON.'), ...VILLAGE);
def(216, note('The moonshine distillery, in a fog of whiskey fumes; a bleary watchman: \u2018Nay anither step.\u2019'), ch('The watchman.', ['Fight him, at 225', 225], ['Stagger back to the village map', [...VILLAGE]]));
def(225, note('So drunk you miss two out of every three throws.'), fight([{n:'watchman', lp:25, hit:6, dmg:2, id:'watchman'}], {miss23:true, note:'25 LIFE POINTS and a +2 club up his kilt. You miss two of every three throws.', win:231}));
def(231, note('He isn\u2019t dead, just pickled; and you are not much better.'), ...VILLAGE);
def(200, note('Three swords like cricket stumps, a net, a spiked ball: a Pogolfit field, an umpire, and two Scottish teams with collapsible cabers.'), ch('A wee game?', ['Play, at 206', 206], ['Politely refuse', [...VILLAGE]]));
def(206, note('Australian rules: you bat against both teams. The cabers come down like Doomsday.'), to(214));
def(214, note('A limestone cavern, sunlight through a hole, faces above: \u2018Ye scored a four!\u2019 No exit; a huge cracked egg in a corner.'), ch('In the cavern.', ['The kilt rope, at 221', 221], ['The egg, at 224', 224]));
def(221, note('A rope of kilts tied corner to corner.'), roll('Will the knots hold? Two dice, 7 or more', 2, [[2, 6, [fn('kiltFall')]], [7, 12, [to(228)]]], {luck:false}));
def(228, note('Your four won the match; the teams march off piping.'), ...VILLAGE);
def(224, note('Something huge is hatching.'), ch('The egg.', ['Climb the kilt rope, at 221', 221], ['Stay, at 229', 229]));
def(229, note('A giant gold-eyed dragon: \u2018Momma!\u2019 It will fly you out and fight for you in the next seven combats: 7,000 LIFE POINTS, 6 to hit, dice damage only.'), count('dragon', 7), to(233));
def(233, note('It lands by the tree: \u2018I\u2019ll learn to speak Dragonlore.\u2019'), ...VILLAGE);
def(208, note('A haggis farm. EJ pokes the flimsy lock: three haggi crash out, and one charges you.'), fight([{n:'haggis', lp:40, hit:5, dmg:6, id:'haggis', roll12:true}], {seq:'zombie', note:'40 LIFE POINTS, hits on 5, +6; slow, so you strike twice for each of its strikes. A 12 and it rolls on you, killing you outright.', win:213}));
def(213, note('The Welsh haggis farmer, with a magic leek.'), fight([{n:'Welsh haggis farmer', lp:25, hit:9, id:'welsh', leek:true, hum:true}], {note:'The leek needs 9 to hit, does triple dice damage, and gives you indigestion: you cannot strike or cast spells for two combat rounds. (His LIFE POINTS are not printed: see the ruling.)', win:219}));
def(219, note('Take the leek: a valuable vegetable weapon.'), once('leek', item('magic leek')), ...VILLAGE);

/* Loch Ness and the Legion's headquarters */
def(90, note('Cecil the horse runs you south to the northern bank of Loch Ness: the Legion\u2019s new headquarters are underground on the far side, and they are after Pip.'), ch('Across the loch.', ['Float your boat, at 94', 94, 'has:folding boat'], ['Fly the carpet across, at 103', 103, 'has:flying carpet'], ['Dive in and swim, at 112', 112]));
def(94, note('Out on the loch, the Loch Ness Monster rears up behind the boat.'), ch('Nessie.', ['Strike first, at 109', 109], ['Talk nicely, at 117', 117]));
def(112, note('Halfway across, the Monster swimming alongside.'), ch('Nessie.', ['Hack at it, at 109', 109], ['Talk to it, at 117', 117]));
def(103, note('The carpet soars over the loch; a head snaps at you, in vain.'), to(123));
def(109, fight([{n:'Loch Ness Monster', lp:50, hit:4, dmg:3, id:'nessie'}], {first:'you', note:'50 LIFE POINTS, needs only 4, +3 a bite. You have the first blow.', win:128}));
def(128, note('Ashore, and another head in the loch.'), to(123));
def(117, note('\u2018Where\u2019s my doughnut? I shan\u2019t give you the password without my doughnut.\u2019'), ch('The doughnut.', ['Hand over a doughnut, at 132', 132, 'has:chocolate doughnut|has:cream doughnut'], ['No doughnut: it lets you go on, to 123', 123]));
def(132, ch('\u2018Is that chocolate or cream?\u2019', ['Chocolate, at 158', [drop('chocolate doughnut'), to(158)], 'has:chocolate doughnut'], ['Cream, at 171', [drop('cream doughnut'), to(171)], 'has:cream doughnut'], ['No doughnut after all: on to 123', 123, ['!has:chocolate doughnut', '!has:cream doughnut']]));
def(158, note('\u2018My favorite!\u2019 It carries you across in its mouth: \u2018The password\u2019s Googlie-Bong. Googlie-Bong Two Twenty to be exact.\u2019'), flag('password'), to(123));
def(171, note('\u2018I can\u2019t stand cream doughnuts!\u2019'), to(109));
def(123, note('A corpse on a pole points at a skull-shaped opening: THIS WAY. A vulture standard: CAESAR SIC IN OMNIBUS.'), ch('The Legion\u2019s headquarters.', ['Enter, at 143', 143], ['The back of the notice, at 152', 152]));
def(152, note('THAT WAY.'), to(143));
def(143, note('A square chamber of bones; BRUTUS SIC IN AT; a black statue of a corpse admiring itself: I WOULDN\u2019T GO ANY FURTHER IF I WERE YOU. A slab seals the entrance behind you. Exits: a corridor south, doors west (KEEP OUT!) and east.'), ch('Your Destiny.', ['The corridor south, at 172', 172], ['The western door, at 178', 178], ['The eastern door, at 184', 184], ['Examine the statue, at 192', 192]));
def(192, note('OUR FOUNDER. It just squats there.'), ch('Next.', ['The corridor south, at 172', 172], ['The western door, at 178', 178], ['The eastern door, at 184', 184]));
def(184, note('A blank wall and a spent spear trap.'), ch('Next.', ['The corridor south, at 172', 172], ['The statue, at 192', 192], ['The western door, at 178', 178]));
def(178, note('An orc in a hammock offers a secret exit: ten masons\u2019 hats blew off and were handed back at random; the probability that exactly nine (and only nine) got their own hat back. Add 190 to it.'),
  secret('If you have worked it out, turn to the section', 190, [ch('Stay.', ['The statue, at 192', 192], ['The eastern door, at 184', 184], ['The corridor south, at 172', 172])]));
def(190, note('Out on the shore of Loch Ness.'), ch('Outside.', ['Back in, at 123', 123], ['Back to the map at 36', 36], ['The map at 8', 8]));
def(172, note('Fifty yards on, a guarded crossroads and a sentry box: an armored mummy, invincible and indestructible, which cannot move but can stop you, unless you have the password.'),
  ch('The armored mummy.', ['Give the password, at 188', 188, 'f:password'], ['Fight your way past, at 194', 194], ['Back: the statue, at 192', 192], ['The western door, at 178', 178], ['The eastern door, at 184', 184]));
def(194, die('The armored mummy flicks you idly.'));
def(188, note('It whispers: \u2018Add seven to the number given with the password and go directly to that section.\u2019'), secret('The section', 227, [note('You can\u2019t remember the number: back the way you came.'), to(143)], {'220':[to(220)]}));
def(227, note('\u2018You\u2019re right. A pity.\u2019 You may go south, or back north, but east or west over its dead body.'), ch('Past the mummy.', ['South, to 232', 232], ['Back north, to 143', 143], ['East or west: fight it, at 234', 234]));
def(234, die('Splat!'));
def(232, note('A horrid wrongness: sultry air, the sweet smell of decay, bats humming the Anvil Chorus, a gibbering right wall and a weeping, bleeding left one.'), ch('Are you SURE you want to keep going south?', ['Go on, at 235', 235], ['Reconsider, at 227', 227]));
def(235, note('The Legion of the Dead: rank on rank of corpses, and every foe you ever vanquished, all motionless. Merlin steps out from behind a pillar, his eyes 98 per cent white: \u2018I\u2019ll make you a Colonel.\u2019 EJ: \u2018Either you kill him or cure him. And the word that activates the lotus wand is hollyhocks. A sunstone should cure him, right between the eyes.\u2019'), flag('lotusWord'),
  ch('Merlin.', ['Use the sunstone, at 237', 237, 'has:Sunstone'], ['Fight, at 236', 236]));
def(236, note('EJ\u2019s blade ties itself in a granny knot; green light from Merlin\u2019s eyes; you plunge into darkness, and emerge not at 14 but at the skull-shaped castle.'), to(57));
def(237, drop('Sunstone'), note('The sunstone embeds itself between Merlin\u2019s weird eyes. \u2018Pip! I\u2019ve been dead, haven\u2019t I?\u2019 The Legion begins to stir; you dive for the exit with Merlin.'), note('PIP TRIUMPHANT: read it in your book.'), fn('score'), end('win', 'Merlin is saved, and the Legion of the Dead routed.'));

/* the Castle of Regnum Piscator (the map on page 41) */
def(92, note('A cobbled courtyard like Glastonbury Market on a Fair Day; a pedlar selling clockwork monkeys that can climb nearly anything.'), fn('castle', {at:'92', extra:true}));
def(97, note('The stables. Horse manure.'), ...CASTLE);
def(101, note('A hay store.'), ch('The hay.', ['Search it, at 116', 116], ['Back to the castle map', CASTLE]));
def(116, note('Nothing but hay.'), ...CASTLE);
def(107, note('The groom\u2019s quarters: \u2018The throne room\u2019s next door. At least the waiting room is.\u2019'), ...CASTLE);
def(104, note('\u2018A thousand gold pieces each,\u2019 says the gypsy pedlar.'), ch('The clockwork monkey.', ['Pay 1,000 gold pieces, at 124', 124, 'gold>=1000'], ['Back to the courtyard', [to(92)]]));
def(124, gold(-1000, 'the clockwork monkey'), once('monkey', item('clockwork monkey')), note('Wind it up in a fight (4 or more on one die, and you lose any chance of first strike): your opponent misses every second blow. A 12 from your opponent shatters it.'), to(92));
def(113, note('An inner courtyard: double doors north and south, a corridor east with a door just south of it. A bustling graybeard: \u2018Are you here for an audience?\u2019'), ch('An audience?', ['Yes, at 130', 130], ['No: the castle map', CASTLE]));
def(130, note('\u2018There\u2019s a bit of a queue. Slip over to 125 and do as the palace nerd tells you.\u2019'), ch('Next.', ['To 125', 125], ['The castle map', CASTLE]));
def(118, note('The waiting room, officials in black tights with black rods: \u2018Take a seat, over there at 137.\u2019'), ch('The waiting room.', ['Sit, at 137', 137], ['The castle map', CASTLE]));
def(137, note('A quarter of an hour, then the official gives YOU a purse of 1,000 gold pieces: a bribe to get you into the next room faster.'), once('purse137', gold(1000, 'the official\u2019s bribe')), ch('Next.', ['The next room, at 125', 125], ['South through the double doors to 113', 113]));
def(125, note('Seventeen people; a neat nerd in frock coat and spats: \u2018Sit! Sit! Sit!\u2019'), ch('The nerd.', ['Sit, at 145', 145], ['The western door, to 118', 118], ['The northern door, at 154', 154]));
def(145, note('Three hours. \u2018I assume you have my bribe ready. A thousand gold pieces.\u2019'), ch('The bribe.', ['Bribe him, at 173', 173, 'gold>=1000'], ['Tell him to go contort himself, at 154', 154]));
def(173, gold(-1000, 'the nerd\u2019s bribe'), note('Grovelling servility. \u2018A word in your ear: keep the casket!\u2019'), to(133));
def(154, note('The nerd\u2019s war dance: no Friendly Reaction will stop him now.'), fight([{n:'palace nerd', lp:25, hit:5, id:'nerd', spats7:true}], {fr:false, note:'25 LIFE POINTS, strikes on 5. A throw of 7 from him and his spats blind you: you miss your next three hits.', win:[flag('nerdDead'), ...CASTLE]}));
def(133, note('The Audience Chamber: the Fisher King, cursed by the Wicked Wizard Ansalom until the bravest adventurer slays him. \u2018I finished him years ago,\u2019 you say. The curse breaks; the castle crumbles to a few stones in the clearing. A golden ray shows a casket: a diamond as large as a duck egg, the Sunstone, and Regnum Piscator\u2019s letter.'),
  flag('castleGone'), once('sunstone', item('Sunstone')),
  note('Sell it for 100,000,000 gold pieces; crush it in your right hand to destroy every opponent facing you; crush it in your left for 20 PERMANENT LIFE POINTS; or keep it for the day you meet the Legion of the Dead.'),
  ch('Choose wisely.', ['Keep it', []], ['Sell it: 100,000,000 gold pieces', [drop('Sunstone'), gold(100000000, 'the Sunstone')]], ['Crush it in your left hand: 20 PERMANENT LIFE POINTS', [drop('Sunstone'), fn('perm20')]]), to(48));
def(138, note('The largest loo you have ever seen: pink marble, a sunken pool with a shark, potted palms with monkeys, a gilt throne.'), ch('The loo.', ['Use it, at 167', 167], ['The castle map', CASTLE]));
def(167, note('You should remember to go before you come out on an adventure.'), ...CASTLE);
def(150, note('A guard post: two burly sergeants-at-arms with pikes, in chain mail. Not to the death: halve their LIFE POINTS and you may pass; let them halve yours and they sling you back to the courtyard.'), fn('guards'));
def(156, note('An elderly man with no trousers: \u2018This is a dressing room!\u2019'), ...CASTLE);
def(164, note('A king\u2019s bedchamber, and a very pretty young woman in an EXCALIBUR JUNIOR FAN CLUB tunic battering you with a blunt instrument: \u2018You stay out of Daddy\u2019s room!\u2019'), lp(-5, 'the princess\u2019s blunt instrument'), ch('The princess.', ['Attack her, at 186', 186], ['Talk sense into her, at 195', 195], ['Retreat to the castle map', CASTLE]));
def(186, note('\u2018You can\u2019t expect me to fight her, she\u2019s one of my fans!\u2019 EJ mutinies.'), ch('The mutiny.', ['Attack her without EJ, at 199', 199], ['Reason with EJ, at 209', 209], ['Reason with her, at 195', 195], ['Back to the castle map', CASTLE]));
def(209, note('EJ sticks himself in the floor. Sweet reason fails.'), ch('Next.', ['Attack her, at 199', 199], ['Reason with her, at 195', 195], ['Back to the castle map', CASTLE]));
def(199, note('A Ming vase, a golden po on your head, a wardrobe. A fiasco: grab EJ and run.'), ...CASTLE);
def(195, note('\u2018I borrowed this tunic from my stupid sister!\u2019 EJ drags you out.'), ...CASTLE);
def(144, note('A glass-walled conservatory of vines and creepers: easy in, harder out.'), roll('Getting out: one die, 5 or more', 1, [[5, 6, [note('Out.'), ...CASTLE]], [1, 4, [roll('Again: one die. 3 or less a Strangler Vine, 4 or more a Crawling Creeper', 1, [[1, 3, [fight([{n:'Strangler Vine', lp:25, hit:2, flat:5, id:'vine', vine12:true, veg:true}], {note:'25 LIFE POINTS; 5 damage every round whatever the dice, and a 12 sends you to 14.', win:CASTLE})]], [4, 6, [fight([{n:'Crawling Creeper', lp:20, hit:6, id:'creeper', creeper:true, veg:true}], {note:'20 LIFE POINTS; it cannot kill you, but you score only half the dice damage in as many later fights as the rounds it takes you to kill it.', win:[fn('creeperDone'), ...CASTLE]})]]], {luck:false})]]], {luck:false}));
def(170, note('The Light Tower: a spiral staircase faced with sparkling stone.'), ch('The tower.', ['Climb, at 187', 187], ['The castle map', CASTLE]));
def(187, note('A sunlit chamber: across the lake a vulture flag, CAESAR SIC IN OMNIBUS; Merlin\u2019s own horoscope foretells his death, joining the Legion, and that he will rely on Pip: instructions left in the chest. The chest is empty.'), ...CASTLE);
def(181, note('The Dark Tower: a gloomy spiral staircase.'), ch('The Dark Tower.', ['Go in, at 197', 197], ['The castle map', CASTLE]));
def(197, note('A gloomy upper chamber, bolted shutters, large crates.'), ch('The crates.', ['Examine them, at 204', 204], ['Open the shutters, at 210', 210]));
def(204, note('Coffins, opening: vampires.'), roll('How many: one die, halved and rounded up', 1, [], {k:'vampN', luck:false}), fn('vamps204'));
def(212, note('You fling open the shutters: sunlight turns them to dust, and the odd large signet ring.'), ch('Next.', ['Try on a signet ring, at 215', 215], ['Rummage in a heap of dust, at 218', 218]));
def(210, note('Sunlight, and hideous screams, then silence. Coffins of dust and the odd signet ring.'), ch('Next.', ['The castle map', CASTLE], ['Try on a signet ring, at 215', 215]));
def(215, note('The ring shrinks to fit, glows green: you are changing into a bat.'), ch('The bat.', ['Cut it off, at 223', 223], ['Let it happen, at 226', 226]));
def(223, note('EJ cuts off the ring, and a goodly portion of your finger: 1 less than the dice damage in every fight, until you die and grow another body.'), flag('finger'), ...CASTLE);
def(226, note('Whistling restores your sight. NAMTAB turns you back. As a bat you cannot use EJ (6 to hit), a 10, 11 or 12 drains your opponent dead, and opponents need 2 more to hit you.'), once('batring', item('vampire ring'), roll('Charges in the ring: one die', 1, [], {k:'batN', luck:false}), fn('batCharges')), ...CASTLE);
def(218, note('In the dust of a large vampire: a Lotus Wand. Its bands: GOLD full LIFE POINTS; BLUE an Armor of Light (3 off any damage); RED +2 on your damage; GREEN a sure Friendly Reaction where one is possible; SILVER terribly good-looking for three sections. It needs a secret word.'), once('wand', item('Lotus Wand'), roll('Its uses this adventure: one die', 1, [], {k:'wandN', luck:false}), fn('wandCharges')), ...CASTLE);

/* the dungeon under the ruin (the map on page 45) */
def(96, iff('f:trapDone', [note('The crossroads, its pit trap blocked.'), ...DUNGEON], []), note('A crossroads, and a T-shaped pit trap of poisoned stakes. A curiously-shaped slab might be cut and rearranged to block it: one cut, says EJ, or he goes on strike (the diagrams in your book).'),
  ch('The slab.', ['I did it with one cut', [flag('trapDone'), ...DUNGEON]], ['I needed more than one cut', [flag('trapDone'), fn('ejStrike'), note('EJ is on strike for the rest of the adventure: bare hands from now on.'), ...DUNGEON]], ['I can\u2019t work it out', [die('You starve beside the pit.')]]));
def(98, note('Rickety stairs.'), fn('stairs98'));
def(102, note('A ruined torture chamber; a fettered skeleton on the wall: \u2018The place is haunted. Cut me down and the spooks will get you.\u2019'), ch('The skeleton.', ['Cut him down, at 122', 122], ['Back by the map', DUNGEON]));
def(122, note('Wailing: the ghosts.'), roll('How many ghosts: two dice', 2, [], {k:'ghostN', luck:false}), fn('ghosts'));
def(142, note('\u2018By George, that was some fight!\u2019 The skeleton rattles along with you until he is killed or the adventure ends: 30 LIFE POINTS, hits on 5, +2 with a Torturer\u2019s Mace. You can heal him as you heal yourself, and he fights when you say.'), once('skel', fn('skelJoin')), ...DUNGEON);
def(108, note('A 30\u2019 \u00d7 30\u2019 chamber, a passage north-west, and a pit covered with iron bars.'), ch('The barred pit.', ['Examine the pit, at 127', 127], ['The passage north-west, at 135', 135], ['East, to 96', [fn('dgo', {to:'96'})]]));
def(127, note('Four emaciated old men in the pit, and a tongue spell in an Oxford accent: the grille opens only when you know who is guilty. Albert: \u2018Ben did it!\u2019 Ben: \u2018Marmaduke did it!\u2019 Barney: \u2018I didn\u2019t do it.\u2019 Marmaduke: \u2018Ben lied.\u2019 Only one statement is true.'),
  ch('Who did it?', ['Ben, at 148', 148], ['Barney, at 157', 157], ['Marmaduke, at 165', 165], ['Albert, at 176', 176], ['Leave them to rot: the map', DUNGEON]));
def(148, note('The grille holds; the old men hurl abuse.'), ...DUNGEON);
def(165, note('The grille holds; the old men hurl abuse.'), ...DUNGEON);
def(176, note('The grille holds; the old men hurl abuse.'), ...DUNGEON);
def(157, note('The grille comes away: the first in fifteen years. Albert hands you a reward in a filthy germ-ridden handkerchief.'), ch('The handkerchief.', ['Risk the germs, at 183', 183], ['Back by the map', DUNGEON]));
def(183, note('A giant germ, saluting: at the start of a fight throw two dice; above 8 it makes your enemy so sick his damage is halved; a 2 and you catch it, and do half damage. You have it for the rest of the adventure.'), once('germ', item('giant germ')), ...DUNGEON);
def(135, note('North-west several hundred yards to a heap of rubble.'), ch('The rubble.', ['Search it, at 159', 159], ['Back to 108', 108]));
def(159, note('A purse of 20 silver pieces (about two gold), and one coin that always comes down tails.'), once('tails', gold(2, 'the silver pieces'), item('tails coin')), to(108));
def(114, note('A north-south passage of six cell doors with barred windows, A at the north to F at the south.'), ch('The cells.', ['Cell A, at 131', 131], ['Cell B, at 136', 136], ['Cell C, at 141', 141], ['Cell D, at 147', 147], ['Cell E, at 153', 153], ['Cell F, at 160', 160], ['Back by the map', DUNGEON]));
def(131, note('You fling the door wide; it slams shut. Again; it slams shut.'), ch('The door.', ['Again, at 149', 149], ['Another cell, at 114', 114]));
def(149, note('It slams shut.'), ch('The door.', ['Again, at 179', 179], ['Another cell, at 114', 114]));
def(179, note('Slammed shut again!'), ch('The door.', ['Again, at 193', 193], ['Another cell, at 114', 114]));
def(193, note('For a moment you think you\u2019ve done it; it slams shut.'), ch('The door.', ['Stop this nonsense, at 114', 114], ['Again, at 149', 149]));
def(136, note('A cross between a tiger and an orang-utan hurls itself at you.'), ch('The orang-utiger.', ['Embrace it like a long-lost brother, at 161', 161], ['Fight it, at 166', 166]));
def(161, note('It purrs. A new pet: it will NOT fight to your orders, but a throw of 10 or more at the start of a fight means it joins in: 30 LIFE POINTS, hits on 4, +3, and hard to hit.'), once('tiger', fn('tigerJoin')), to(114));
def(166, fight([{n:'orang-utiger', lp:30, hit:4, dmg:3, id:'tiger'}], {fast:true, note:'30 LIFE POINTS, hits on 4, +3; so fast you need 1 more than usual to hit it.', win:114}));
def(141, note('Empty, and no secret door.'), to(114));
def(147, note('An empty cell.'), ch('The empty cell.', ['Search it, at 175', 175], ['Another cell, at 114', 114]));
def(175, note('Still empty.'), to(114));
def(153, note('A little old lady in tweeds with a gamp: she was a beautiful young princess when this started. She stomps off.'), to(114));
def(160, note('A wave of water and a five-foot frog bounding to freedom. You may catch your death of cold: for the next three sections, one die each; above 3 and you have a streamer for ten sections (2 off any damage you score).'), flag('frog', 3), to(114));
def(119, note('Daylight at the top of rickety stairs.'), ch('The stairs.', ['Climb them, at 139', 139], ['Back by the map', DUNGEON]));
def(139, roll('The rickety steps: two dice, above 5', 2, [[2, 5, [lp(-7, 'crashing through the steps'), ch('Through the steps.', ['Try again, at 139', 139], ['Back the way you came, to 96', [fn('dgo', {to:'96'})]])]], [6, 12, [to(168)]]], {luck:false}));
def(168, note('Daylight! An overgrown entrance some distance from the castle.'), to(57));

/* the Dreamtime (page 110): only when you decide to SLEEP */
def('d2', note('Your pet chihuahua, grown large as an elephant, wants a walk.'), roll('Two dice: 4 or less and you don\u2019t survive', 2, [[2, 4, [die('Walked to death.')]], [5, 12, [fn('heal', {n:10, why:'the exercise'}), ...WAKE]]], {luck:false}));
def('d3', note('A barn dance with a stick of giant rhubarb, demon at the rhumba: half of its 700 gold pieces prize.'), gold(350, 'the spot prize'), WAKE);
def('d4', note('Insomnia: roll again.'), roll('The Dreamtime: two dice', 2, [[2, 12, [fn('dreamGo')]]], {luck:false}));
def('d5', note('A flock of savage chickens.'), ...HURT('Two dice of LIFE POINTS', 2, 'the savage chickens'), WAKE);
def('d6', note('The Fountain of Youth in Tibet, frozen: an icicle restores you to full LIFE POINTS.'), fn('fullLP'), WAKE);
def('d7', note('Astral Ninjas of the Phantom Grunweasel\u2019s cult climb to your bedroom.'), roll('One die: 4 or more and they fall', 1, [[4, 6, WAKE], [1, 3, [roll('How many Ninjas: one die', 1, [], {k:'ninjaN', luck:false}), fn('ninjas')]]], {luck:false}));
def('d8', note('A pawn on a giant chessboard, menaced by a Black Bishop.'), roll('One die: 4 or more a blessing, 3 or less a bashing', 1, [[4, 6, [roll('A double dice roll of LIFE POINTS back', 2, [], {heal:true, why:'the blessing', luck:false})]], [1, 3, [...HURT('A double dice roll of LIFE POINTS lost', 2, 'the Black Bishop')]]], {luck:false}), WAKE);
def('d9', note('A new dye turns your face bright red: back to the section where you slept, sure of the first strike against any enemy for five sections.'), count('redface', 5), WAKE);
def('d10', note('Shrunk into a bowl of alphabet soup.'), roll('Swimming: two dice, 8 or more', 2, [[2, 7, [die('Drowned in alphabet soup.')]], [8, 12, [fn('fullLP'), ...WAKE]]], {luck:false}));
def('d11', note('Pennies from heaven: 500 gold pieces in copper under your pillow.'), gold(500, 'pennies from heaven'), WAKE);
def('d12', note('You join a Roman Legion: 10 LIFE POINTS back, and opponents score 1 less than the dice damage against you for the rest of the adventure.'), fn('heal', {n:10, why:'basic training'}), flag('legion'), WAKE);

/* death: Section 14 */
def(14, fn('dead14'));
def(220, note('A smelly limbo section, surrounded by man-eating dinosaurs. Go back to the section you just came from.'), fn('goBack'));

/* ---------- helpers ---------- */
const hasC = (c, n) => (c.inv || []).includes(n);
const F_ = c => (c.sf = c.sf || {});
const num = v => +v || 0;
const dropC = (c, n) => { const i = (c.inv || []).indexOf(n); if(i >= 0) c.inv.splice(i, 1); };
const ask = (f, A_) => { f.asks = f.asks || []; if(f.ask) f.asks.push(A_); else f.ask = A_; };
const nextAsk = f => { if(!f.ask && f.asks && f.asks.length) f.ask = f.asks.shift(); };
const liveF = f => f.list.filter(x => !x.dead && x.lp > (x.koAt != null ? x.koAt : 5));
const tgtOf = f => { const L_ = liveF(f); return L_.find(y => y.i === f.tgt) || L_[0]; };
const allyList = f => f.allies || (f.allies = []);
const fighting = a => a.lp > 0;
const pickTank = (c, f, H) => { f.tank = H.test(c, 'rul:rAlly=b') ? null : (allyList(f).find(fighting) || null); };
const joinNow = (f, k) => { const i = f.queue.indexOf('you'); f.queue.splice(i >= 0 ? i + 1 : f.queue.length, 0, 'ally:' + k); };
const lastSum = f => f && f.atkD ? f.atkD.reduce((a, b) => a + b, 0) : 0;
const ALLY = {skel:{n:'the skeleton', hit:5, dmg:2, lpK:'skelLP'}, tiger:{n:'the orang-utiger', hit:4, dmg:3, lpK:'tigerLP', fast:true}, dragon:{n:'the gold-eyed dragon', hit:6, dmg:0, lpK:'dragonLP'}};
const addAlly = (c, f, k, H) => { if(allyList(f).some(a => a.k === k)) return; const A_ = ALLY[k]; allyList(f).push({k, n:A_.n, lp:num(c[A_.lpK]), hit:A_.hit, dmg:A_.dmg, fast:A_.fast}); joinNow(f, k); pickTank(c, f, H); };
const syncAllies = c => { const f = c.g && c.g.fight; if(!f) return; for(const a of allyList(f)) c[ALLY[a.k].lpK] = Math.max(0, a.lp); };
const PACK = [];

/* the castle map (page 41): rooms and their doors; the guard post (150) stands between the inner courtyard and the east */
const CROOM = {'92':'the open courtyard', '97':'the stables', '101':'the hay store', '107':'the groom\u2019s room', '113':'the inner courtyard', '118':'the waiting room', '125':'the room of the palace nerd', '133':'the Audience Chamber', '138':'the loo', '144':'the conservatory', '156':'the dressing room', '164':'the king\u2019s bedchamber', '170':'the Light Tower', '181':'the Dark Tower'};
const CADJ = {'92':['97', '107', '113', '101'], '97':['92'], '101':['92'], '107':['92'], '113':['92', '118', '138', '164', '156', '170'], '118':['113', '125'], '125':['118', '133'], '138':['113'], '144':['133', '181', '170'], '181':['144'], '170':['144', '164', '156', '113'], '164':['113', '156', '170'], '156':['113', '164', '170']};
const EAST = ['164', '156', '170', '144', '181'];
/* the dungeon (page 45): where you fell in, the stairs up (98) to the torture chamber, the crossroads (96) */
const DROOM = {'f':'where you fell in', '102':'the torture chamber', '96':'the crossroads', '108':'the chamber of the barred pit', '114':'the passage of cells', '119':'the stairs to daylight'};
const DADJ = {'f':['102', '96'], '102':['f'], '96':['f', '108', '114', '119'], '108':['96'], '114':['96'], '119':['96']};
const VPLACES = [[200, 'the Pogolfit field'], [208, 'the haggis farm'], [216, 'the moonshine distillery'], [126, 'the blacksmith\u2019s forge'], [230, 'the general store'], [180, 'the tavern'], [134, 'the duckpond'], [163, 'the thatched cottages'], [151, 'the Wee Kirk'], [189, 'Castle MacHoot']];
const RATING = n => n <= 0 ? 'Adventurer Lord' : n <= 5 ? 'Adventurer Knight' : n <= 10 ? 'Master Adventurer' : n <= 15 ? 'Senior Adventurer' : n <= 20 ? 'Adventurer Novice' : 'Bungling Nincompoop';
const cap1 = s => s[0].toUpperCase() + s.slice(1);

const FN = {
  lossK(c, st, H){ H.chgLP(c, -num(c.sf[st.k]) * (st.mult || 1), {why:st.why}); return num(c.lp) <= 0 ? [die()] : []; },
  fullLP(c, st, H){ const n = H.cap(c) - num(c.lp); if(n > 0) H.chgLP(c, n, {why:'every LIFE POINT restored'}); return []; },
  heal(c, st, H){ const n = Math.min(st.n, Math.max(0, H.cap(c) - num(c.lp))); if(n) H.chgLP(c, n, {why:st.why}); return []; },
  perm20(c, st, H){ c.perm = num(c.perm) + 20; c.lp = num(c.lp) + 20; H.say(c, `20 PERMANENT LIFE POINTS (${c.perm} in all).`); return []; },
  poolSkin(c, st, H){ const s = F_(c); if(s.got_pool) return []; if(['Waterskin (full)', 'Wineskin (full)', 'Whiskeyskin (full)'].some(x => hasC(c, x))){ s.got_pool = 1; c.pool = 6; H.say(c, 'You fill your skin: six doses of the pool\u2019s water, each restoring you to full LIFE POINTS.'); } return []; },
  knarCharges(c, st, H){ c.knar = 2 * num(c.sf.knarN); H.say(c, `The Amulet of Knar has ${c.knar} charges.`); return []; },
  batCharges(c, st, H){ c.bat = num(c.sf.batN); H.say(c, `The vampire ring has ${c.bat} ${c.bat === 1 ? 'charge' : 'charges'}.`); return []; },
  wandCharges(c, st, H){ c.wand = num(c.sf.wandN); H.say(c, `The Lotus Wand has ${c.wand} ${c.wand === 1 ? 'use' : 'uses'}, once you know its word.`); return []; },
  skelJoin(c, st, H){ c.skelLP = 30; return []; },
  tigerJoin(c, st, H){ c.tigerLP = 30; return []; },
  shapes(c, st, H){ const n = Math.ceil(Math.max(0, num(c.sf.shp) - 2) / 2);
    if(!n){ H.say(c, 'You touched none of them.'); return [to(st.to)]; }
    return [fight(Array.from({length:n}, (_, i) => ({n:`weird shape ${i + 1}`, lp:10, hit:6, kill11:true})), {note:`${n} ${n === 1 ? 'shape' : 'shapes'}, 10 LIFE POINTS each; a throw of 11 or 12 from any kills you outright.`, win:[to(st.to)]})]; },
  wolves(c, st, H){ const n = Math.max(1, num(c.sf.wolfN)); return [fight(Array.from({length:n}, (_, i) => ({n:`timber wolf ${i + 1}`, lp:20, hit:6, dmg:2})), {note:`${n} wolves, 20 LIFE POINTS each, fangs +2. The wolf you attacked won\u2019t fight back.`, win:51})]; },
  ghosts(c, st, H){ const n = Math.max(1, num(c.sf.ghostN)); return [fight(Array.from({length:n}, (_, i) => ({n:`ghost ${i + 1}`, lp:10, hit:6, flat:0, kill11:true})), {note:`${n} ghosts, 10 LIFE POINTS each. On 6 or better a ghost frightens you but does no damage; on 11 or 12 its chill hand plucks out your heart.`, win:142})]; },
  vamps204(c, st, H){ const n = Math.max(1, Math.ceil(num(c.sf.vampN) / 2)); return [fight(Array.from({length:n}, (_, i) => ({n:`vampire ${i + 1}`, lp:25, hit:6, kill12:true, hum:true})), {note:`${n} ${n === 1 ? 'vampire' : 'vampires'}, 25 LIFE POINTS each, scores on 6, dice damage only; a double six drains every drop of your blood.`, win:212})]; },
  ninjas(c, st, H){ const n = Math.max(1, num(c.sf.ninjaN)); return [fight(Array.from({length:n}, (_, i) => ({n:`Astral Ninja ${i + 1}`, lp:15, hit:4, dmg:3})), {fr:false, note:`${n} Astral Ninjas, 15 LIFE POINTS each, strike on 4, +3. 5 LIFE POINTS back for every one you defeat.`, win:[fn('heal', {n:5 * n, why:'the Ninjas defeated'}), ...WAKE]})]; },
  kiltFall(c, st, H){ const v = num(c.g.lastRoll); H.chgLP(c, -v, {why:'the fall from the kilt rope'}); if(num(c.lp) <= 0) return [die('The kilt knots gave.')]; return [note('You must try the climb again.'), to(221)]; },
  creeperDone(c, st, H){ return []; },
  r84(c, st, H){ const h = H.test(c, 'rul:r84=b') ? 71 : 72; return [ch('Next.', ['Change your mind: the village, at 66', 66], ['The cliffs, at 68', 68], [`Chase the horses, at ${h}`, h], ['Walk south, at 77', 77])]; },
  alcohol(c, st, H){ if(hasC(c, 'Temperance card')) return [die('Alcohol! The Temperance card explodes and blows your head off.')]; return []; },
  smith(c, st, H){ F_(c).realLP = num(c.lp); return [fight([{n:'Smith the smith', lp:45, hit:6, id:'smith'}], {fr:false, pseudo:true, you:{hit:6, noWeapons:true}, note:'A test of strength in PSEUDO LIFE POINTS: 45 for him; yours start at your LIFE POINTS less the 5 he has just bonked off. Without EJ you need 6, dice damage only. Nobody dies: bring him to zero and you win.', win:[fn('realLP'), to(174)], dead:[fn('realLP'), note('He wins the test.'), ...VILLAGE]})]; },
  realLP(c, st, H){ const s = F_(c); if(s.realLP != null){ c.lp = s.realLP; delete s.realLP; H.say(c, 'The test is over: your real LIFE POINTS are as they were.'); } return []; },
  guards(c, st, H){ const half = Math.ceil(num(c.lp) / 2); const G = [1, 2].map(i => ({n:`sergeant-at-arms ${i}`, lp:20, hit:5, dmg:3, arm:2, koAt:10}));
    return [fight(G, {fr:false, koBelow:half + 1, note:`Two sergeants, 20 LIFE POINTS each, strike on 5, +3; their chain mail takes 2 off your damage. Not to the death: halve each of theirs (to 10) and you pass; if they halve yours (below ${half + 1}) they sling you back to the courtyard.`, win:[flag('guardsPast'), note('You may pass.'), fn('castle', {at:F_(c).wantE ? null : '113', go:F_(c).wantE})], ko:[note('They sling you all the way back to the courtyard.'), to(92)]})]; },
  castle(c, st, H){ const s = F_(c); const r = st.at || s.croom || '92'; const o = [];
    for(const n of CADJ[r] || ['92']){ if(n === '133' && r === '125' && !s.nerdDead) continue;
      const lbl = `${cap1(CROOM[n])}, at ${n}`;
      if(EAST.includes(n) && !EAST.includes(r) && !s.guardsPast) o.push([`${lbl} (past the guard post, at 150)`, [fn('wantE', {to:n}), to(150)]]);
      else o.push([lbl, [to(n)]]); }
    if(r === '92'){ o.push(['Buy a clockwork monkey, at 104', [to(104)]]); o.push(['Leave over the drawbridge, back to 48', [to(48)]]); }
    if(st.go){ delete s.wantE; return [to(st.go)]; }
    return [{t:'choose', q:`The castle map: you are in ${CROOM[r] || 'the castle'}.`, o}]; },
  wantE(c, st, H){ F_(c).wantE = st.to; return []; },
  dungeon(c, st, H){ const s = F_(c); const r = s.droom || 'f'; const o = [];
    for(const n of DADJ[r] || []){ o.push([n === 'f' ? 'Back to where you fell in' : `${cap1(DROOM[n])}, at ${n}`, [fn('dgo', {to:n})]]); }
    return [{t:'choose', q:`The dungeon map: you are at ${DROOM[r] || 'the dungeon'}.`, o}]; },
  dgo(c, st, H){ const s = F_(c), from = s.droom || 'f', t = st.to;
    if((from === 'f' && t === '102') || (from === '102' && t === 'f')){ s.dest = t; return [to(98)]; }
    if(t === 'f'){ s.droom = 'f'; return [note('Back where you fell in.'), fn('dungeon')]; }
    return [to(t)]; },
  stairs98(c, st, H){ const s = F_(c), dest = s.dest || '102', back = dest === '102' ? 'f' : '102';
    return [ch('The rickety stairs.', ['Go back the way you came', [fn('dset', {r:back}), fn('dungeon')]], ['Risk them', [roll('The stairs: two dice, 6 or more', 2, [[2, 5, [...HURT('Thrown down the stairs: a double dice roll of LIFE POINTS', 2, 'the rickety stairs')]], [6, 12, []]], {luck:false}), dest === '102' ? to(102) : fn('dset', {r:'f'}), ...(dest === 'f' ? [fn('dungeon')] : [])]])]; },
  dset(c, st, H){ F_(c).droom = st.r; return []; },
  village(c, st, H){ const o = VPLACES.map(([n, nm]) => [`${cap1(nm)}, at ${n}`, [to(n)]]);
    o.push(['Leave: the cliffs, at 68', [to(68)]], ['Leave: chase the horses, at 72', [to(72)]], ['Leave: walk south, at 77', [to(77)]]);
    return [{t:'choose', q:'Ochnatoberlochnaburry: the village map. Choose a place.', o}]; },
  goBack(c, st, H){ const p = c.path || [], back = p.length > 1 ? p[p.length - 2] : '8'; return [to(back === '220' ? '8' : back)]; },
  score(c, st, H){ const d = num(c.deaths); H.say(c, `DEATHOMETER: ${d} ${d === 1 ? 'death' : 'deaths'}. Adventure Score ${1000 - d}: ${RATING(d)}.`); return []; },
  dreamGo(c, st, H){ return [to('d' + c.g.lastRoll)]; },
  dreamBack(c, st, H){ if(!c.sf.sleptAt) return [to('8')]; const back = c.sf.sleptAt, q = c.sf.dreamQ; delete c.sf.sleptAt; delete c.sf.dreamQ; H.say(c, 'You wake.'); c.g.sec = back; c.g.q = q || []; return []; },
  /* Section 14 */
  dead14(c, st, H){ c.deaths = num(c.deaths) + 1; const back = c.g.prev; const o = [];
    if(back && back !== '14' && back !== 'start') o.push([`Re-roll your LIFE POINTS and start again at the section where you were slaughtered (${/^d/.test(back) ? 'the Dreamtime' : back})`, [fn('restart', {to:/^d/.test(back) ? (F_(c).sleptAt || '8') : back})]]);
    o.push(['Re-roll your LIFE POINTS and start again from the beginning (1)', [fn('restart', {to:'1', fresh:true})]]);
    return [note(`DEATHOMETER: box ${c.deaths} blocked in.`), {t:'choose', q:'One late Pip. Re-roll your LIFE POINTS (once, this time), then choose.', o}]; },
  restart(c, st, H){ const d = H.roll(2); c.lpTries = [H.sum(d) * 4]; c.lpS = c.lpTries[0]; c.lp = c.lpS + num(c.perm); H.rec('LIFE POINTS', d, 6, 0, 'times four');
    const s = F_(c), fresh = st.fresh || H.test(c, 'rul:r14=b'), keep = {};
    for(const k of ['rul', 'lotusWord', 'password']) if(s[k] != null) keep[k] = s[k];
    if(!fresh) for(const k of Object.keys(s)) if(!['sleptAt', 'dreamQ', 'blind', 'frog', 'cold', 'jadeDrain', 'ej2dNow'].includes(k)) keep[k] = s[k];
    if(fresh){ H.kit(c, book, true); c.pool = 0; c.cube = 0; c.knar = 0; c.brandy = 0; c.tea = 0; c.bat = 0; c.wand = 0; c.dragon = 0; c.skelLP = 0; c.tigerLP = 0; c.ej2d = 0; c.redface = 0; c.creeperN = 0; }
    c.sf = keep; c.sf.wpn = 'ej';
    H.say(c, `New LIFE POINTS: ${c.lp}.${fresh ? ' A repeat journey: what you found is lost, and enemies you killed are back with half their LIFE POINTS.' : ' You keep what you carried.'}`);
    if(fresh) delete c.sf.lifeKilled;
    return [to(st.to)]; }
};
FN.coldOn = (c, st, H) => { F_(c).cold = 10; delete F_(c).frog; H.say(c, 'A real streamer: 2 off any damage you score for ten sections.'); return []; };
FN.unblind = (c, st, H) => { delete F_(c).blind; H.say(c, 'A double 6: you can see again.'); return []; };
FN.ejStrike = (c, st, H) => { dropC(c, 'Excalibur Junior'); c.inv.push('EJ (on strike)'); c.sf.wpn = 'fist'; return []; };
FN.wrestleEnd = (c, st, H) => { const s = F_(c); if(s.realW != null){ if(H.test(c, 'rul:rWrestle=b')){ c.lp = s.realW; H.say(c, 'Your LIFE POINTS are as they were before the wrestle.'); } delete s.realW; } if(num(c.lp) < 1) c.lp = 1; return []; };

const FA = {
  skel(c, st, f, H){ addAlly(c, f, 'skel', H); f.last = 'You send the skeleton in.'; H.say(c, f.last); },
  bat(c, st, f, H){ c.bat = num(c.bat) - 1; f.bat = 1; st.you = Object.assign({}, st.you || {}, {hit:6, noWeapons:true}); f.last = `You turn into a vampire bat (${c.bat} ${c.bat === 1 ? 'charge' : 'charges'} left): 6 to hit, a 10, 11 or 12 drains your foe dead, and your foes need 2 more to hit you.`; return 'turn'; },
  sunR(c, st, f, H){ dropC(c, 'Sunstone'); for(const x of f.list){ x.lp = 0; x.dead = true; } f.last = 'You crush the Sunstone in your right hand: every opponent facing you is destroyed.'; H.say(c, f.last); return 'win'; },
  monkey(c, st, f, H){ f.monkeyTry = 1; ask(f, {k:'monkey', q:'Wind up the clockwork monkey: one die, 4 or more', n:1, hint:'Your opponent then misses every second blow'}); },
  anointed(c, st, f, H){ f.anointTry = 1; ask(f, {k:'anoint', q:'The Protection of the Anointed: two dice, 10 or more', n:2, hint:'10, 11 or 12 and the enemy refuses to fight an Anglican vicar'}); },
  knar2(c, st, f, H){ c.knar = num(c.knar) - 1; f.knar2 = 1; f.last = `The Amulet of Knar: +2 on your damage in this combat (${c.knar} charges left).`; H.say(c, f.last); },
  knarKO(c, st, f, H){ c.knar = num(c.knar) - 1; for(const x of f.list) if(!x.noKO) x.koAt = Math.max(num(x.koAt), 10); f.last = `The Amulet of Knar: you knock out an enemy at 10 in this combat (${c.knar} charges left).`; H.say(c, f.last); if(!f.list.some(x => !x.dead && (x.kill || x.lp > (x.koAt != null ? x.koAt : 5)))) return 'win'; },
  knar1(c, st, f, H){ c.knar = num(c.knar) - 1; f.add1 = 1; st.you = Object.assign({}, st.you || {}, {add:num((st.you || {}).add) + 1}); f.last = `The Amulet of Knar: 1 added to your next strike (${c.knar} charges left).`; H.say(c, f.last); },
  germ(c, st, f, H){ f.germTry = 1; ask(f, {k:'germ', q:'The giant germ: two dice, above 8', n:2, hint:'Above 8 your enemy\u2019s damage is halved; a 2 and you catch it, and do half damage'}); },
  tiger(c, st, f, H){ f.tigerTry = 1; ask(f, {k:'tiger', q:'Will the orang-utiger join in? Two dice, 10 or more', n:2, hint:'It will not fight to your orders'}); }
};
const SA = {
  cube(c, H){ c.cube = num(c.cube) - 1; return [roll('A side of the ivory cube: two dice of LIFE POINTS back', 2, [], {heal:true, why:'the ivory cube', luck:false})]; },
  pool(c, H){ c.pool = num(c.pool) - 1; return [fn('fullLP')]; },
  brandy(c, H){ if(hasC(c, 'Temperance card')) return [die('Alcohol! The Temperance card explodes.')]; c.brandy = num(c.brandy) - 1; F_(c).drunk = 1; return [fn('fullLP'), note('Drunk: you miss every third blow in your next combat.')]; },
  tea1(c, H){ c.tea = 0; return [fn('fullLP')]; },
  tea2(c, H){ c.tea = 0; c.teaCups = 3; return [roll('Mrs MacHoot\u2019s tea: two dice of LIFE POINTS back', 2, [], {heal:true, why:'the tea', luck:false})]; },
  tea3(c, H){ c.teaCups = num(c.teaCups) - 1; return [roll('Mrs MacHoot\u2019s tea: two dice of LIFE POINTS back', 2, [], {heal:true, why:'the tea', luck:false})]; },
  knarH(c, H){ c.knar = num(c.knar) - 1; return [roll('The Amulet of Knar: a double dice roll of LIFE POINTS', 2, [], {heal:true, why:'the Amulet of Knar', luck:false})]; },
  knarG(c, H){ c.knar = num(c.knar) - 1; return [gold(1000, 'the Amulet of Knar')]; },
  knarF(c, H){ c.knar = num(c.knar) - 1; F_(c).knarFR = 1; H.say(c, 'Your next Friendly Reaction test has double the chance.'); },
  wandGold(c, H){ c.wand = num(c.wand) - 1; return [fn('fullLP')]; },
  wandBlue(c, H){ c.wand = num(c.wand) - 1; F_(c).wandBlue = 1; H.say(c, 'An Armor of Light: 3 off any damage in your next combat.'); },
  wandRed(c, H){ c.wand = num(c.wand) - 1; F_(c).wandRed = 1; H.say(c, 'The red band: +2 on your damage in your next combat.'); },
  wandGreen(c, H){ c.wand = num(c.wand) - 1; F_(c).wandGreen = 1; H.say(c, 'The green band: your next Friendly Reaction is sure.'); },
  wandSilver(c, H){ c.wand = num(c.wand) - 1; H.say(c, 'Terribly good-looking for three sections.'); },
  skelHeal(c, H){ c.pot = num(c.pot) - 1; return [roll('A dose of Healing Potion for the skeleton: two dice', 2, [], {k:'skH', luck:false}), fn('skelHeal')]; }
};
FN.skelHeal = (c, st, H) => { c.skelLP = Math.min(30, num(c.skelLP) + num(c.sf.skH)); H.say(c, `The skeleton is back to ${c.skelLP} LIFE POINTS.`); return []; };

const book = {id:'gq:8', sys:'gq', title:'Legion of the Dead', series:'GrailQuest', start:'start', death:'14', S, fn:FN, FA, SA, freeShop:true, firstDefault:'roll2', repeatHalf:true, lifeDead:true,
  startLine:'Cody\u2019s Net Spell: the Legion of the Dead is marching on Avalon.',
  kit0:{inv:['Excalibur Junior'], ff:0, fb:0, pot:0, salve:0}, kit:{inv:['Excalibur Junior'], ff:0, fb:0, pot:0, salve:0},
  newNote:'Excalibur Junior is with you; at 2 you choose six items.',
  armor:{'armored kilt':3},
  shop:[['The room of junk', ITEMS2.map(x => [x, 0, {one:true}])]],
  shopNote(c){ return 'Six items only, or you can\u2019t fight properly.'; },
  secTitle(id){ return id === 'win' ? 'Pip Triumphant' : null; },
  ghostMsg(list){ return `${list.map(x => x.n).join(', ')}: already dead.`; },
  spells:[
    {k:'panic', n:'P.A.N.I.C.', cost:3, fight:true, d:'takes 4 more off every blow against you'},
    {k:'pow', n:'P.O.W.', cost:3, fight:true, d:'your next blow does 10 more'},
    {k:'pill', n:'P.I.L.L.', cost:3, fight:true, d:'your foe misses three turns, laughing'},
    {k:'pad', n:'P.A.D.', cost:3, fight:true, d:'a dart for 10 damage'},
    {k:'pir', n:'Pi R Squared', cost:3, fight:true, d:'two strikes each turn for the rest of the fight'},
    {k:'pip', n:'P.I.P.', cost:3, out:true, d:'immune to the next poison'},
    {k:'pin', n:'P.I.N.', cost:3, d:'neutralizes one spell on an object'},
    {k:'ffs', n:'the Firefinger spell', cost:3, fight:true, out:true, once:true, d:'ten Lightning Bolts of 10'},
    {k:'fbs', n:'the Fireball spell', cost:3, fight:true, out:true, once:true, d:'two Fireballs of 75'},
    {k:'plop', n:'P.L.O.P.', cost:3, need:6, d:'picks one lock a section, on 6 or more'},
    {k:'pid', n:'P.I.D.', cost:3, out:true, d:'shrinks you to six inches until the next section'},
    {k:'pals', n:'P.A.L.S.', cost:3, fight:true, veg:true, d:'an attacking vegetable turns friendly'},
    {k:'pil', n:'P.I.L.', cost:3, d:'levitation (indoors you bang your head: half your LIFE POINTS)'},
    {k:'pops', n:'P.O.P.S.', cost:3, fight:true, ej:true, d:'doubles Excalibur Junior\u2019s next damage, halves the one after'}],
  test(c, t){ let m;
    if((m = t.match(/^spl:(\w+)$/))) return ((c.spl || {})[m[1]] || 0) > 0;
    if((m = t.match(/^lk:(\w+)$/))) return !!((c.sf || {}).lifeKilled || {})[m[1]]; },
  onEnter(c, id, H){ const s = F_(c), out = [];
    if(CROOM[id]) s.croom = id;
    if(DROOM[id]) s.droom = id; if(id === '87') s.droom = 'f';
    if(id === '14' || /^d\d/.test(id) || id === 'start') return out;
    if(num(c.redface) > 0) c.redface--;
    if(s.jadeDrain) out.push(lp(-2, 'the Jade Vampire\u2019s drain'));
    if(num(s.cold) > 0){ s.cold--; if(!s.cold) H.say(c, 'Your cold is gone.'); }
    if(num(s.frog) > 0){ s.frog--; out.push(roll('Catching cold? One die: above 3 and you have a streamer', 1, [[4, 6, [fn('coldOn')]], [1, 3, []]], {luck:false})); }
    if(s.blind && s.lastSec && s.lastSec !== id) out.push(roll('Does the blindness wear off? Two dice: a double 6', 2, [[12, 12, [fn('unblind')]], [2, 11, []]], {luck:false}));
    s.lastSec = id;
    return out; },
  fightStart(c, st, f, H){ const s = F_(c), dream = /^d\d/.test(c.g.sec);
    if(dream) return;
    if(num(c.ej2d) > 0){ c.ej2d--; f.ej2d = 1; H.say(c, `EJ is still two-dimensional: 8 to hit with him, 1 off your damage (${c.ej2d} more ${c.ej2d === 1 ? 'fight' : 'fights'}).`); }
    if(s.drunk){ delete s.drunk; f.drunk = 1; H.say(c, 'The brandy: you miss every third blow in this combat.'); }
    if(num(c.creeperN) > 0){ c.creeperN--; f.creeperHalf = 1; H.say(c, `Weakened by the Crawling Creeper: half damage in this fight (${c.creeperN} more).`); }
    if(s.wandBlue){ delete s.wandBlue; f.armX = 3; } if(s.wandRed){ delete s.wandRed; f.wandRed = 1; }
    if(num(c.dragon) > 0 && num(c.dragonLP || 7000) > 0){ if(c.dragonLP == null) c.dragonLP = 7000; c.dragon--; f.dragonIn = 1; }
    if(st.miss23) f.miss23 = 1; if(s.blind) f.blindFight = 1;
    if(st.fast) f.fast = 1;
    if(st.wrestle) s.realW = num(c.lp);
    for(const x of f.list) if(x.id === 'welsh') { x.lp = H.test(c, 'rul:rWelsh=b') ? 15 : 25; x.lp0 = x.lp; }
    if(st.pseudo){ f.pseudo = 1; H.chgLP(c, -5, {why:'PSEUDO LIFE POINTS: the smith\u2019s bonk'}); } },
  firstStrike(c, st, f, H){ if(num(c.redface) > 0) return 'you'; return null; },
  needAdj(c, st, base){ const f = c.g && c.g.fight; let b = base; if(f && f.ej2d && (c.sf || {}).wpn !== 'fist' && hasC(c, 'Excalibur Junior') && !(st.you || {}).noWeapons) b = Math.max(b, 8); if(f && f.fast) b += 1; return b; },
  roundAdj(c, st, f, q, H){
    if(f.dragonIn && !allyList(f).some(a => a.k === 'dragon')){ addAlly(c, f, 'dragon', H); H.say(c, `The gold-eyed dragon fights for you (${c.dragon} more ${c.dragon === 1 ? 'combat' : 'combats'} after this).`); }
    if(num(f.indig) > 0){ f.indig--; const i = q.indexOf('you'); if(i >= 0){ q.splice(i, 1); H.say(c, 'The leek\u2019s indigestion: you cannot strike or cast this round.'); } }
    for(const a of allyList(f)) if(fighting(a)){ const i = q.lastIndexOf('you'); q.splice(i >= 0 ? i + 1 : q.length, 0, 'ally:' + a.k); }
    if(!q.length) q.push('you'); },
  foeAdd(c, st, x, f, H, d){ const tot = d ? d.reduce((a, b) => a + b, 0) : 0; f.lastTot = tot; f.curFoe = x; x.hitThis = false; x.nStrike = num(x.nStrike) + 1;
    let add = 0;
    if(x.stiff && f.rnd % 3 === 0) add -= 3;
    if(f.bat) add -= 2;
    if(f.monkey){ x.monkeyN = num(x.monkeyN) + 1; if(tot === 12){ f.monkey = 0; dropC(c, 'clockwork monkey'); H.say(c, 'A 12: the clockwork monkey shatters.'); } else if(x.monkeyN % 2 === 0){ return -100; } }
    return add; },
  foeHit(c, st, x, tot, H){ const f = c.g.fight, t = f.lastTot; x.hitThis = true;
    if((x.kill11 || x.drag11) && t >= 11){ c.lp = 0; return `a ${t}: ${x.drag11 ? 'it drags you over the edge' : 'it kills you outright'}.`; }
    if((x.kill12 || x.roll12 || x.vine12) && t === 12){ c.lp = 0; return `a 12: ${x.roll12 ? 'it rolls on you' : x.vine12 ? 'it sends you to 14' : 'it drains every drop of your blood'}.`; }
    if(x.jade3){ x.runN = num(x.runN) + 1; if(x.runN >= 3 && !F_(c).jadeDrain){ F_(c).jadeDrain = 1; H.say(c, 'Three hits in a row: her vampiric talents. 2 LIFE POINTS every new section from now on.'); } }
    if(x.run3 && x.nStrike > 1){ x.runN = num(x.runN) + 1; if(x.runN >= 3){ c.lp = 0; return 'three successful strikes running: he drains every drop of your blood.'; } }
    if(x.spats7 && t === 7){ f.blindN = 3; H.say(c, 'A 7: his spats blind you. You miss your next three hits.'); }
    if(x.leek){ f.indig = 2; }
    return null; },
  foeDmg(c, st, x, dm, H){ const f = c.g.fight; let d = dm;
    if(x.bite2 && f.lastTot >= 11){ d *= 2; H.say(c, 'The poison bite: double damage.'); }
    if(x.leek) d = 3 * Math.max(0, f.lastTot - x.hit);
    if(f.germ) d = Math.floor(d / 2);
    if(F_(c).legion) d = Math.max(0, d - 1);
    if(x.creeper && num(c.lp) - d < 1) d = Math.max(0, num(c.lp) - 1);
    return Math.max(0, d); },
  myDmg(c, st, x, dm, raw, H){ const f = c.g.fight; let d = dm; const notes = [], n = num(f.myN) + 1;
    if(f.blindN > 0){ f.blindN--; return {dm:0, note:'Blinded by the spats: a miss.'}; }
    if((f.miss23 || f.blindFight) && n % 3 !== 0) return {dm:0, note:f.blindFight ? 'Blind: you hit only on every third roll.' : 'Too drunk: you miss two of every three throws.'};
    if(f.drunk && n % 3 === 0) return {dm:0, note:'The brandy: a missed blow.'};
    if(f.bat && lastSum(f) >= 10){ return {dm:x.lp, note:'A vampire bat\u2019s bite: drained dead.'}; }
    if(f.ej2d && (c.sf || {}).wpn !== 'fist' && !(st.you || {}).noWeapons){ d = Math.max(0, d - 1); notes.push('Two-dimensional EJ: -1.'); }
    if(F_(c).finger){ d = Math.max(0, d - 1); notes.push('The lost finger: -1.'); }
    if(num(F_(c).cold) > 0){ d = Math.max(0, d - 2); notes.push('The streamer: -2.'); }
    if(f.knar2) d += 2; if(f.wandRed) d += 2;
    if(f.germSelf || f.creeperHalf) d = Math.floor(d / 2);
    return {dm:d, note:notes.join(' ')}; },
  afterStrike(c, st, f, who, H){
    if(who === 'you'){ f.myN = num(f.myN) + 1; if(f.add1){ f.add1 = 0; st.you.add = num(st.you.add) - 1; } const v = lastSum(f); delete f.atkD;
      if(st.wrestle && v === 12 && f.list.some(x => x.pin12)){ for(const x of f.list){ x.lp = 0; x.dead = true; } H.say(c, 'A natural 12: you pin the MacHoot.'); } }
    if(who === 'foe' && f.curFoe && !f.curFoe.hitThis) f.curFoe.runN = 0;
    syncAllies(c); if(f.tank && !fighting(f.tank)) pickTank(c, f, H); },
  tankGone(c, f, H){ syncAllies(c); pickTank(c, f, H); },
  afterWin(c, st, f, H){ syncAllies(c); if(f.list.some(x => x.creeper)){ c.creeperN = num(f.rnd); H.say(c, `The Crawling Creeper took ${f.rnd} rounds: half damage in your next ${f.rnd} ${f.rnd === 1 ? 'fight' : 'fights'}.`); } return []; },
  frBoost(c, H){ const s = F_(c); if(s.wandGreen){ delete s.wandGreen; return 'auto'; } if(s.knarFR){ delete s.knarFR; return 'double'; } return 0; },
  fightActs(c, st, f, H){ const o = [], dream = /^d\d/.test(c.g.sec); if(dream) return o;
    if(num(c.skelLP) > 0 && !allyList(f).some(a => a.k === 'skel')) o.push([`Send in the skeleton (${c.skelLP} LIFE POINTS)`, 'skel']);
    if(num(c.tigerLP) > 0 && !f.tigerTry && !allyList(f).some(a => a.k === 'tiger')) o.push(['Will the orang-utiger join in? (two dice, 10 or more)', 'tiger']);
    if(hasC(c, 'giant germ') && !f.germTry) o.push(['The giant germ: two dice at the start of the encounter', 'germ']);
    if(F_(c).anointed && !f.anointTry && num(f.rnd) <= 1) o.push(['The Protection of the Anointed: two dice, 10 or more', 'anointed']);
    if(hasC(c, 'clockwork monkey') && !f.monkeyTry && num(f.rnd) <= 1) o.push(['Wind up the clockwork monkey (one die, 4 or more)', 'monkey']);
    if(hasC(c, 'vampire ring') && num(c.bat) > 0 && !f.bat) o.push([`Turn into a vampire bat (${c.bat} ${c.bat === 1 ? 'charge' : 'charges'})`, 'bat']);
    if(hasC(c, 'Sunstone')) o.push(['Crush the Sunstone in your right hand: destroy every opponent facing you', 'sunR']);
    if(hasC(c, 'Amulet of Knar') && num(c.knar) > 0){ if(!f.knar2) o.push(['The Amulet of Knar: +2 on your damage this combat', 'knar2']); o.push(['The Amulet of Knar: knock out at 10 this combat', 'knarKO']); if(!f.add1) o.push(['The Amulet of Knar: add 1 to your next strike', 'knar1']); }
    return o; },
  askRes(c, st, f, A_, v, d, H){ let r;
    if(A_.k === 'monkey'){ if(v >= 4){ f.monkey = 1; H.say(c, `${v}: the monkey\u2019s antics fascinate your opponent, who misses every second blow.`); } else H.say(c, `${v}: you can\u2019t wind it up.`); r = 'turn'; }
    if(A_.k === 'anoint'){ if(v >= 10){ for(const x of f.list){ x.lp = 0; x.dead = true; } H.say(c, `${v}: your enemy will not fight an Anglican vicar.`); r = 'win'; } else H.say(c, `${v}: the Protection does not hold this time.`); }
    if(A_.k === 'germ'){ if(v > 8){ f.germ = 1; H.say(c, `${v}: the germ has them: their damage is halved.`); } else if(v === 2){ f.germSelf = 1; H.say(c, '2: you catch it yourself, and do half damage.'); } else H.say(c, `${v}: they are immune.`); }
    if(A_.k === 'tiger'){ if(v >= 10){ addAlly(c, f, 'tiger', H); H.say(c, `${v}: the orang-utiger joins in.`); } else H.say(c, `${v}: the orang-utiger stays out of it.`); }
    nextAsk(f); return r; },
  allyOf(c, f, t){ const k = String(t).slice(5); return allyList(f).find(a => a.k === k && fighting(a)) || null; },
  allyStrike(c, st, f, t, x, H){ const a = book.allyOf(c, f, t); if(!a) return; const d = H.roll(2), v = H.sum(d); H.rec(a.n, d, 6, 0, `${a.hit} or more hits`);
    if(v < a.hit){ f.last = `${a.n} rolls ${v}: a miss.`; return; }
    const dm = Math.max(0, v - a.hit + num(a.dmg) - num(x.arm)); x.lp = Math.max(0, x.lp - dm); f.last = `${a.n} rolls ${v}: ${x.n} loses ${dm} (${x.lp} left).`; },
  sheetActs(c, fi, H){ const s = F_(c), o = [], idle = !fi && c.g && c.g.q[0] && ['choose', 'goto'].includes(c.g.q[0].t), low = num(c.lp) < H.cap(c);
    if(idle && low && hasC(c, 'ivory cube') && num(c.cube) > 0) o.push([`Use a side of the ivory cube: two dice back (${c.cube} left)`, 'cube']);
    if(idle && low && num(c.pool) > 0) o.push([`Drink a dose of the pool\u2019s water: full LIFE POINTS (${c.pool} left)`, 'pool']);
    if(idle && low && num(c.brandy) > 0 && hasC(c, 'Amulet of Knar')) o.push([`A slug of the brandy: full LIFE POINTS, but drunk next combat (${c.brandy} left)`, 'brandy']);
    if(idle && low && num(c.tea) > 0){ o.push(['Mrs MacHoot\u2019s tea: full LIFE POINTS once', 'tea1']); o.push(['Mrs MacHoot\u2019s tea: two dice, three times', 'tea2']); }
    if(idle && low && num(c.teaCups) > 0) o.push([`Another cup of Mrs MacHoot\u2019s tea: two dice (${c.teaCups} left)`, 'tea3']);
    if(idle && hasC(c, 'Amulet of Knar') && num(c.knar) > 0){ if(low) o.push([`The Amulet of Knar: two dice of LIFE POINTS (${c.knar} charges)`, 'knarH']); o.push([`The Amulet of Knar: a thousand gold pieces (${c.knar} charges)`, 'knarG']); if(!s.knarFR) o.push(['The Amulet of Knar: double your next Friendly Reaction chance', 'knarF']); }
    if(idle && hasC(c, 'Lotus Wand') && s.lotusWord && num(c.wand) > 0){ if(low) o.push(['Hollyhocks: the GOLD band, full LIFE POINTS', 'wandGold']); o.push(['Hollyhocks: the BLUE band, an Armor of Light next combat', 'wandBlue'], ['Hollyhocks: the RED band, +2 damage next combat', 'wandRed'], ['Hollyhocks: the GREEN band, a sure Friendly Reaction', 'wandGreen'], ['Hollyhocks: the SILVER band', 'wandSilver']); }
    if(idle && num(c.skelLP) > 0 && num(c.skelLP) < 30 && num(c.pot) > 0) o.push(['Give the skeleton a dose of Healing Potion', 'skelHeal']);
    return o; },
  sheetRows(c){ const s = F_(c), r = [], M = [];
    if(num(c.skelLP) > 0) M.push(`the skeleton: ${c.skelLP} of 30 LIFE POINTS`); if(num(c.tigerLP) > 0) M.push(`the orang-utiger: ${c.tigerLP} LIFE POINTS`); if(num(c.dragon) > 0) M.push(`the gold-eyed dragon: ${c.dragon} more combats`);
    if(hasC(c, 'Amulet of Knar')) M.push(`Amulet of Knar: ${num(c.knar)} charges`); if(hasC(c, 'vampire ring')) M.push(`vampire ring: ${num(c.bat)} charges`); if(hasC(c, 'Lotus Wand')) M.push(`Lotus Wand: ${num(c.wand)} uses${s.lotusWord ? '' : ' (you do not know its word)'}`);
    if(s.anointed) M.push('the Protection of the Anointed'); if(s.ode) M.push('the Fiend\u2019s Battle Ode'); if(s.password) M.push('the password: Googlie-Bong Two Twenty');
    if(M.length) r.push(['With you', M.join('; ')]);
    const W = []; if(num(c.ej2d) > 0) W.push(`EJ two-dimensional: ${c.ej2d} more fights`); if(hasC(c, 'EJ (on strike)')) W.push('EJ on strike'); if(s.jadeDrain) W.push('the Jade Vampire\u2019s drain: 2 a section'); if(s.blind) W.push('blind from moonshine'); if(num(s.cold) > 0) W.push(`a streamer: ${s.cold} more sections`); if(s.finger) W.push('a lost finger: 1 less damage'); if(num(c.creeperN) > 0) W.push(`weak: half damage, ${c.creeperN} more fights`); if(s.legion) W.push('Roman training: foes do 1 less'); if(num(c.redface) > 0) W.push(`red face: first strike, ${c.redface} more sections`);
    if(W.length) r.push(['You', W.join('; ')]);
    r.push(['Deathometer', `${num(c.deaths)} ${num(c.deaths) === 1 ? 'death' : 'deaths'}: score ${1000 - num(c.deaths)}, ${RATING(num(c.deaths))}`]);
    return r; },
  fnTargets(x){ const T = {r84:['66', '68', '72', '71', '77'], wolves:['51'], ghosts:['142'], vamps204:['212'], shapes:[], kiltFall:['221'], smith:['174', '106'], guards:['92'], dreamGo:['d2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10', 'd11', 'd12'], dead14:['1'], restart:['1'], goBack:[], wantE:[],
      castle:Object.keys(CROOM).concat(['150']), dungeon:['98', '96', '102', '108', '114', '119'], dgo:['98', '96', '102', '108', '114', '119'], stairs98:['102'], village:VPLACES.map(p => String(p[0])).concat(['68', '72', '77']), alcohol:[]};
    if(x.f === 'shapes') return [x.to];
    if(x.f === 'castle' && x.at === '92') return T.castle.concat(['104', '48']);
    return T[x.f] || []; },
  rulings:[{k:'r14', q:'After a death, when you start again at the section where you were slaughtered, what stays as it was?', why:'Section 14 lets you restart at the beginning or where you died; the rules card says enemies come back with half their LIFE POINTS on a repeat journey, and items are lost.', a:'All of it: what you carry, and the enemies you killed, stay as they were; only starting from the beginning is a repeat journey', b:'Every death begins a repeat journey: your finds are lost and killed enemies come back with half their LIFE POINTS'},
    {k:'r84', q:'At 84 the horses are printed as 71 (the skeleton guards). Where do the horses lead?', why:'Everywhere else the horses are at 72; 71 is a fight in the bone corridor far away.', a:'To 72, the horses', b:'To 71, as printed'},
    {k:'rWrestle', q:'Are the LIFE POINTS lost wrestling the MacHoot (66) real?', why:'66 says the contest ends below 10 and nobody dies, but not whether the points come back; the smith\u2019s test (146) says PSEUDO LIFE POINTS.', a:'Yes: real points, though it cannot kill you', b:'No: your LIFE POINTS are as they were afterwards'},
    {k:'rWelsh', q:'The Welsh haggis farmer\u2019s LIFE POINTS are not printed at 213. How many?', why:'213 gives only his leek: 9 to hit, triple dice damage, two rounds of indigestion.', a:'25', b:'15'},
    {k:'rAlly', q:'When the skeleton, the orang-utiger or the dragon fights for you, whom do your enemies strike?', why:'The book does not say how enemies divide their blows.', a:'The first companion still fighting, while it lasts', b:'Only you'}],
  pdfPage(sec, np){ const k = String(sec); const n = PG[k] || (/^d/.test(k) ? 110 : k === 'win' ? 106 : PG.start); return Math.min(np || 999, n); }
};
window.BOOKS.gq8 = book;
})();
