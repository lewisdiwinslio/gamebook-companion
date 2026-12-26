/* Oliver Johnson, The Lord of Shadow Keep (Golden Dragon 3, 1985). Sections 1 to 300. Game mechanics only: no text from the book
   is reproduced here; read each section in your copy. Step types are run by gdg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const PG={"1": 10, "2": 10, "3": 11, "4": 11, "5": 11, "6": 12, "7": 12, "8": 12, "9": 13, "10": 13, "11": 13, "12": 13, "13": 13, "14": 13, "15": 14, "16": 14, "17": 14, "18": 14, "19": 15, "20": 15, "21": 15, "22": 15, "23": 15, "24": 16, "25": 16, "26": 16, "27": 17, "28": 17, "29": 17, "30": 17, "31": 17, "32": 17, "33": 17, "34": 18, "35": 18, "36": 18, "37": 18, "38": 18, "39": 19, "40": 19, "41": 19, "42": 19, "43": 20, "44": 20, "45": 21, "46": 21, "47": 21, "48": 22, "49": 22, "50": 22, "51": 22, "52": 23, "53": 23, "54": 23, "55": 23, "56": 23, "57": 23, "58": 23, "59": 24, "60": 24, "61": 24, "62": 25, "63": 25, "64": 25, "65": 25, "66": 26, "67": 26, "68": 26, "69": 26, "70": 26, "71": 27, "72": 27, "73": 27, "74": 27, "75": 28, "76": 28, "77": 28, "78": 29, "79": 29, "80": 29, "81": 29, "82": 29, "83": 29, "84": 30, "85": 30, "86": 30, "87": 31, "88": 31, "89": 31, "90": 31, "91": 31, "92": 32, "93": 32, "94": 32, "95": 32, "96": 32, "97": 32, "98": 33, "99": 33, "100": 33, "101": 33, "102": 33, "103": 34, "104": 34, "105": 34, "106": 35, "107": 35, "108": 35, "109": 35, "110": 35, "111": 35, "112": 35, "113": 36, "114": 36, "115": 37, "116": 37, "117": 37, "118": 37, "119": 37, "120": 37, "121": 38, "122": 38, "123": 38, "124": 38, "125": 38, "126": 38, "127": 38, "128": 39, "129": 39, "130": 40, "131": 40, "132": 40, "133": 40, "134": 40, "135": 41, "136": 41, "137": 41, "138": 41, "139": 42, "140": 42, "141": 42, "142": 42, "143": 43, "144": 43, "145": 43, "146": 43, "147": 44, "148": 44, "149": 44, "150": 45, "151": 45, "152": 45, "153": 45, "154": 45, "155": 45, "156": 46, "157": 46, "158": 46, "159": 47, "160": 47, "161": 47, "162": 47, "163": 47, "164": 47, "165": 48, "166": 48, "167": 49, "168": 49, "169": 49, "170": 50, "171": 50, "172": 51, "173": 51, "174": 51, "175": 51, "176": 51, "177": 52, "178": 52, "179": 53, "180": 53, "181": 53, "182": 53, "183": 53, "184": 54, "185": 54, "186": 54, "187": 54, "188": 54, "189": 54, "190": 55, "191": 55, "192": 55, "193": 55, "194": 55, "195": 55, "196": 56, "197": 56, "198": 56, "199": 56, "200": 56, "201": 56, "202": 57, "203": 57, "204": 57, "205": 57, "206": 57, "207": 58, "208": 58, "209": 58, "210": 59, "211": 59, "212": 59, "213": 59, "214": 59, "215": 59, "216": 59, "217": 60, "218": 60, "219": 61, "220": 61, "221": 61, "222": 61, "223": 61, "224": 61, "225": 62, "226": 62, "227": 62, "228": 62, "229": 62, "230": 63, "231": 63, "232": 63, "233": 64, "234": 64, "235": 64, "236": 64, "237": 64, "238": 64, "239": 65, "240": 65, "241": 65, "242": 65, "243": 66, "244": 66, "245": 66, "246": 66, "247": 67, "248": 67, "249": 68, "250": 68, "251": 68, "252": 68, "253": 68, "254": 69, "255": 69, "256": 69, "257": 70, "258": 70, "259": 70, "260": 70, "261": 70, "262": 71, "263": 71, "264": 71, "265": 71, "266": 71, "267": 71, "268": 72, "269": 72, "270": 73, "271": 73, "272": 73, "273": 73, "274": 74, "275": 74, "276": 74, "277": 74, "278": 75, "279": 75, "280": 75, "281": 75, "282": 75, "283": 75, "284": 76, "285": 76, "286": 76, "287": 76, "288": 77, "289": 77, "290": 78, "291": 78, "292": 78, "293": 78, "294": 78, "295": 78, "296": 79, "297": 79, "298": 79, "299": 80, "300": 80};
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const vig = (n, why) => ({t:'vig', n, why}), full = why => ({t:'vig', full:true, why});
const stat = (k, n, why) => ({t:'vig', k, n, why}), restore = (k, why) => ({t:'vig', k, full:true, why});
const normal = (k, n) => ({t:'normal', k, n});
const gold = (n, why) => ({t:'gold', n, why});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const has = (it, y, n) => iff('has:' + it, y, n);
const roll = (q, n, rows, o) => Object.assign({t:'roll', q, n, tbl:(rows||[]).map(r => [r[0], r[1], A(r[2])])}, o||{});
const agi = (q, y, n) => ({t:'test', k:'agi', q, y:A(y), n:A(n)}), psi = (q, y, n) => ({t:'test', k:'psi', q, y:A(y), n:A(n)});
/* a fight: foes [[name, VIGOR]...], rows [[lo, hi, {you:n}|{foe:n}|{go:sec}]...] */
const fight = (foes, rows, o) => { const f = Object.assign({t:'fight', foes:foes.map(([n, v]) => ({n, vig:v})), rows}, o||{}); for(const k of ['win','lose']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee) f.flee = Object.assign({}, f.flee, {to:String(f.flee.to)}); return f; };
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const die = x => ({t:'die', x});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const DEATH = x => [die(x)];
const yu = n => ({you:n}), fo = n => ({foe:n});
const unflag = k => ({t:'unflag', k});
const take = (q, max, o) => ({t:'take', q, max, o});
def(1, ch('A black-cloaked rider gallops up behind you.', ['Spur your horse to a gallop', 161], ['Rein in and face the rider', 271], ['Hide in the bushes', 58]));
def(2, ch('She laughs at the ball.', ['Choose another item from your backpack', 125], ['Speak to her', 10]));
def(3, to(117));
def(4, ch('Lifelike statues block the way; chains rustle beyond.', ['Make your way round the statues', 109], ['Go back and try the gold door', 96], ['Go back and try the wooden door', 106]));
def(5, agi('The grille flies at you', 52, 266));
def(6, has('Shambol Eyehawk\u2019s staff', [to(170)], [to(227)]));
def(7, to(74));
def(8, ch('Monotonous voices behind the door.', ['Enter the room', 207], ['Have the Bronze Warrior pull the lever', 118], ['Pull the lever yourself', 197]));
def(9, roll('One chance to hit the skeletal rider: one die', 1, [[1, 4, 191], [5, 6, 279]]));
def(10, fight([['Weretiger', 12]], [[2, 3, yu(4)], [4, 6, yu(3)], [7, 12, fo(3)]], {win:194}));
def(11, DEATH('The Vampires close round you.'));
def(12, to(101));
def(13, to(270));
def(14, ch('‘Run while you have a chance!’', ['Take his advice and escape', 146], ['Ignore it', 155]));
def(15, to(78));
def(16, agi('The halberd swings down', 76, 162));
def(17, vig(10, 'the ‘Strong Stuff’'), to(34));
def(18, fight([['Swamp Wyrm', 9]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:190}));
def(19, vig(-3, 'the Ogre\u2019s bone'), fight([['Ogre', 12]], [[2, 5, yu(3)], [6, 12, fo(3)]], {flee:{to:128}, win:111}));
def(20, ch('A faint bubbling behind a door.', ['Go in', 105], ['Continue', 34]));
def(21, vig(-3, 'your own dagger'), to(248));
def(22, vig(10, 'the Bull\u2019s Blood'), to(212));
def(23, take('Take what you like from the desk', 4, ['clay doll of a Dwarf', 'jar of pickled toads', 'necklace of spiders\u2019 legs', 'skull candle-holder']), ch('The Witch\u2019s desk.', ['Leave and go on down the corridor', 43], ['Look at the Witch', 237]));
def(24, ch('A heavy oak door.', ['Force it (lose 2 VIGOR)', [vig(-2, 'forcing the door'), to(163)]], ['Continue down the corridor', 150]));
def(25, to(258));
def(26, iff('f:string', [note('You have been unwinding the ball of string.'), to(128)], [to(185)]));
def(27, ch('An oily black river: a ferry, or the bridge 200 metres away.', ['Hail the ferryman', 278], ['Ride to the bridge', 50]));
def(28, ch('The ball of string has nearly run out.', ['Retrace your steps', 229], ['Go on without it', [unflag('string'), drop('ball of string'), to(91)]]));
def(29, fight([['Skeleton', 9]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:136}));
def(30, ch('‘I\u2019m the ghost of Darkrobe\u2019s mistress.’', ['Accept her gift', 210], ['Refuse it again', 217]));
def(31, roll('Nausea: two dice from your VIGOR', 2, [], {hurt:1, why:'the nausea'}), to(156));
def(32, to(74));
def(33, ch('A Vampire calls after you.', ['Ignore him and rush off', 265], ['Stop and listen', 82]));
def(34, to(167));
def(35, item('green leather boots'), normal('agi', 3), to(37));
def(36, drop('acorn'), to(239));
def(37, ch('A corridor east and west beyond the bronze doors.', ['West', 128], ['East', 20]));
def(38, ch('A hidden room with a fountain.', ['Investigate the fountain', 149], ['Go through the far door', 56]));
def(39, to(153));
def(40, drop('jar of Werewolf wine'), take('Take what you like', 3, ['ball of string', 'copper key', 'thighbone']), ch('The Ogre snores.', ['Go through the door with the ball of string', [flag('string'), to(174)], 'has:ball of string'], ['Go through the door', 261, '!has:ball of string'], ['Turn back', 128]));
def(41, gold(17, 'the Ruffians\u2019 pockets'), take('Take what you like', 2, ['pair of loaded dice', 'locket with a strand of golden hair']), to(78));
def(42, fight([['Water Monster', 9]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:35}));
def(43, ch('Through the panel: the Dwarf at his desk under the chandelier.', ['Take out an item from your backpack', 285], ['Rush into the library', 66]));
def(44, drop('thighbone'), ch('The Minotaur chews the bone.', ['Follow the young man', 75], ['Retrace your steps', 26]));
def(45, to(88));
def(46, to(290));
def(47, ch('The Inn: a rusty Knight, three Ruffians, the landlord.', ['Talk to the Innkeeper', 51], ['Sit at the Knight\u2019s table', 63], ['Join the Ruffians', 72], ['Leave and go on to Shadow Keep', 78]));
def(48, fight([['Orc', 9]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:114}));
def(49, vig(-3, 'a twisted ankle'), to(239));
def(50, ch('‘Toll - orl yor gold or yor life!’', ['Put your gold in the box', [fn('toll'), to(177)]], ['Step on to the bridge anyway', 25]));
def(51, to(78));
def(52, has('Throwing Dagger', [to(32)], [to(198)]));
def(53, to(37));
def(54, has('Troll\u2019s bowling ball', [to(220)], [ch('Nothing in your backpack is of use here.', ['Step out into the corridor', 16], ['Go back and try the gold door', 96], ['Go back and try the iron door', 4])]));
def(55, ch('The Knight is cut down; the Ruffians leave.', ['Talk to the Innkeeper', 51], ['Go on towards Shadow Keep', 78]));
def(56, to(37));
def(57, ch('‘Speciality of the day, sir!’', ['Eat a little', 241], ['Order some wine', 189]));
def(58, ch('An old man by the barrow offers his jug.', ['Drink from it', 73], ['Decline', 268]));
def(59, iff('f:hawk', [note('The Golden Hawk is with you.'), to(116)], [to(93)]));
def(60, has('ball of string', [to(28)], [to(91)]));
def(61, iff('f:hawk', [to(139)], [to(119)]));
def(62, take('Take what you like', 1, ['bronze key']), to(70));
def(63, ch('‘Give me oil, I pray you.’', ['Oil his armor from your lantern', 80], ['Refuse', 184]));
def(64, ch('‘Step from my path and let me by!’', ['Step off on to the swampy ground', 202], ['Make him leave the path', 234]));
def(65, ch('Two staircases down from the vestibule.', ['The left-hand stairs to the graveyard', 292], ['The right-hand stairs to the terrace', 83]));
def(66, psi('The Dwarf\u2019s spell of blue light', 12, 280));
def(67, item('Potion of Invisibility'), note('The Potion of Invisibility lasts only as long as it takes to cross a room and strike a blow.'), to(264));
def(68, DEATH('The ghosts of the Darkrobe family close in.'));
def(69, ch('A stooped old man comes along the causeway.', ['Carry on to meet him', 64], ['Hide in the swamp', 18]));
def(70, ch('The healing scroll: read it to restore your VIGOR to normal, once, never in a fight.', ['Read it now', full('the scroll')], ['Take it with you', item('healing scroll')]), to(59));
def(71, vig(6, 'bread and cheese'), to(153));
def(72, ch('The Ruffians invite you to their game.', ['Play', 86], ['Join the Knight', 63], ['Talk to the Innkeeper', 51], ['Leave the Inn and go on', 78]));
def(73, vig(-6, 'the old man\u2019s wine'), to(268));
def(74, to(84));
def(75, has('bull\u2019s horns', [to(22)], [to(273)]));
def(76, agi('The second halberd swings down', 94, 162));
def(77, drop('cloak'), ch('Back in the library.', ['The central passage', 205], ['The left-hand passage', 148]));
def(78, ch('The gateway between two stone skulls.', ['Knock and demand entrance', 240], ['Push at the gate', 130]));
def(79, drop('Basilisk\u2019s head'), ch('The Dragon is stone; a golden egg glints in its nest.', ['Pick up the golden egg', 113], ['Look for an exit', 286]));
def(80, ch('The Knight takes up a halberd against the Ruffians.', ['Help him', 230], ['Leave him to fight alone', 55]));
def(81, to(239));
def(82, ch('Back in the library.', ['The central passage', 205], ['The left-hand passage', 148]));
def(83, ch('A tree grows up to the edge of the terrace.', ['Climb down the tree', 291], ['Use Shambol Eyehawk\u2019s acorns', 36, 'has:acorn']));
def(84, ch('Three stairways down from the library.', ['The central stairway', 205], ['The left-hand stairs, by the red ribbon', 148], ['The right-hand stairs, by the blood', 256]));
def(85, item('bull\u2019s horns'), ch('The young man ran off under the archway.', ['Follow him into the labyrinth', 75], ['Retrace your steps', 26]));
def(86, fn('gamble'), ch('They are cheating.', ['Make an issue of it', 169], ['Talk to the Innkeeper', 51], ['Leave the Inn and go on', 78]));
def(87, ch('A red-haired woman in tiger skin by the fire.', ['Talk to her', 10], ['Offer her something from your backpack', 125]));
def(88, ch('A door in the right-hand wall.', ['Open it', 172], ['Continue up the corridor', 43]));
def(89, vig(-3, 'the cleaver'), fight([['Orc', 12]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:71}));
def(90, to(74));
def(91, has('copper key', [to(233)], [to(5)]));
def(92, DEATH('You fall on to the rocks below.'));
def(93, fight([['Wyrd', 12]], [[2, 3, {you:4, psi:1}], [4, 7, yu(3)], [8, 12, fo(3)]], {win:46}));
def(94, to(65));
def(95, ch('‘Spitter! Where\u2019s my ink?’', ['Ignore the voice and run on', 107], ['Imitate the Lizard Man\u2019s speech', 138], ['Rush into the room with your sword', 3]));
def(96, ch('A chapel with an altar of bones and a golden dagger.', ['Go through the archway', 225], ['Pick up the dagger', 143]));
def(97, drop('clay doll of a Dwarf'), to(74));
def(98, ch('A lighted window: a mastiff watching a door.', ['Force open the window', 231], ['Inch on along the ledge', 158]));
def(99, vig(-15, 'the bolt of hellfire'), to(157));
def(100, fight([['Jewel Warrior', 12]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:269}));
def(101, vig(-2, 'a kick on the shin'), to(296));
def(102, ch('The Ghouls\u2019 feast: ‘The more the merrier!’', ['Go down and join them', 57], ['Leave', 115]));
def(103, fight([['First Troll', 9], ['Second Troll', 12]], [[2, 5, yu(3)], [6, 12, fo(3)]], {from:'trolls', win:120}));
def(104, DEATH('The ghosts in the crypt.'));
def(105, take('Pour some into a bottle?', 1, ['Rat Poison Antidote']), ch('Three labelled vats.', ['Drink the ‘High Fliers’ brew', 253], ['Drink the ‘Strong Stuff’', 17], ['Drink nothing and go on east', 34]));
def(106, ch('Suits of armor with halberds line the corridor.', ['Advance down the corridor', 16], ['Get an item from your backpack first', 54]));
def(107, to(59));
def(108, to(260));
def(109, psi('Turning to stone', 137, 283));
def(110, DEATH('The ghosts hurl you down the pit.'));
def(111, take('Take what you like', 3, ['ball of string', 'thighbone', 'copper key']), iff('has:ball of string', [flag('string'), to(174)], [to(261)]));
def(112, to(267));
def(113, ch('The golden egg is very heavy: to take it you must leave everything in your backpack, and you are slowed (−1 AGILITY).', ['Take the golden egg', [fn('egg')]], ['Leave it', []]), to(286));
def(114, vig(6, 'bread and cheese'), to(153));
def(115, ch('Back in the library.', ['The central stairway', 205], ['The right-hand stairs', 256]));
def(116, fight([['Wyrd', 12]], [[2, 4, {you:3, psi:1}], [5, 6, yu(2)], [7, 12, fo(4)]], {win:209}));
def(117, DEATH('You fall down the shaft beneath the trapdoor.'));
def(118, unflag('bronze'), note('The Bronze Warrior is crushed by the stone block.'), to(88));
def(119, DEATH('You fall down the pit.'));
def(120, gold(12, 'the Trolls'), take('Take what you like', 1, ['Troll\u2019s bowling ball']), fn('tollBack'), to(69));
def(121, ch('The Knight\u2019s Rest inn.', ['Continue along the road to Shadow Keep', 78], ['Enter the Inn', 47]));
def(122, item('Basilisk\u2019s head'), note('The Basilisk\u2019s head is on the end of your sword: you cannot fight with the sword, but the next creature you show the head to is turned to stone.'), to(206));
def(123, take('Take what you like', 1, ['jar of Werewolf wine']), to(27));
def(124, to(37));
def(125, ch('Which will you offer her?', ['The jar of Werewolf wine', 203, 'has:jar of Werewolf wine'], ['The Troll\u2019s bowling ball', 2, 'has:Troll\u2019s bowling ball'], ['The locket with golden hair', 151, 'has:locket with a strand of golden hair'], ['You have none of these: speak to her', 10, ['!has:jar of Werewolf wine', '!has:Troll\u2019s bowling ball', '!has:locket with a strand of golden hair']]));
def(126, DEATH('The stone block crushes you.'));
def(127, DEATH('The Zombies overwhelm you.'));
def(128, ch('A Lizard Man with a rapier: ‘Whath the pathword?’', ['Fight him', 179], ['Bluff with an invented password', 182]));
def(129, ch('A Small Dragon takes a deep breath.', ['FLEE (no FLEE roll: turn to 299)', 299], ['Attack the Dragon', 262]));
def(130, has('skeletal rider\u2019s parchment', [to(140)], [to(240)]));
def(131, to(75));
def(132, ch('Sir Sylvestus\u2019s advice.', ['Test the truth of his story', 288], ['Accept it', 242]));
def(133, fight([['Young Man', 9]], [[2, 5, yu(2)], [6, 12, fo(3)]], {win:60}));
def(134, to(48));
def(135, drop('Rat Poison Antidote'), to(91));
def(136, iff('rul:r136=b', [to(129)], [to(142)]));
def(137, fight([['Basilisk', 12]], [[2, 2, {die:'You catch the Basilisk\u2019s gaze in your armor: you are turned to stone.'}], [3, 6, yu(3)], [7, 7, {fn:'asp', what:'the Basilisk loses 3 VIGOR, but an asp bites you (a second bite kills you)'}], [8, 12, fo(3)]], {win:183}));
def(138, roll('One blow before he reaches the lever: one die', 1, [[1, 2, 117], [3, 6, 152]]));
def(139, fight([['Arkayn Darkrobe', 18]], [[2, 2, {die:'The scythe\u2019s spell paralyses you.'}], [3, 4, yu(4)], [5, 7, yu(2)], [8, 10, fo(3)], [11, 12, fo(6)]], {rounds:2, after:[to(298)], carry:'dark', win:300}));
def(140, drop('skeletal rider\u2019s parchment'), to(244));
def(141, fight([['Ogre', 6]], [[2, 5, yu(3)], [6, 12, fo(3)]], {flee:{to:128}, win:111}));
def(142, agi('A jet of flame', [], [vig(-8, 'the flame')]), has('Basilisk\u2019s head', [to(79)], [to(262)]));
def(143, psi('The dagger draws your hand', 200, 175));
def(144, fight([['Young Man', 9]], [[2, 2, {die:'Tangled in the net, you are finished off.'}], [3, 6, yu(3)], [7, 12, fo(3)]], {win:60}));
def(145, fight([['Four Crushing Branches', 4]], [[2, 4, yu(6)], [5, 7, yu(3)], [8, 10, fo(1)], [11, 12, fo(2)]], {flee:{to:49, how:'free', label:'Jump'}, win:81}));
def(146, to(88));
def(147, to(59));
def(148, ch('‘May I take your cloak, sir?’', ['Hand it over and go through', [drop('cloak'), to(247)]], ['Refuse', 216]));
def(149, ch('Green elven boots between the statues.', ['Wade out to them', 42], ['Leave through the door', 56]));
def(150, ch('A stone block, a lever, a wooden door.', ['Pull the lever', 259], ['Listen at the door', 195]));
def(151, drop('locket with a strand of golden hair'), item('Throwing Dagger'), to(65));
def(152, to(70));
def(153, ch('A huge eye at the keyhole; a dog howls.', ['Open the door', 192], ['Crawl along the ledge outside the window', 98]));
def(154, agi('Black lightning', 272, 99));
def(155, DEATH('The Zombies overwhelm you.'));
def(156, stat('agi', -2, 'the fever'), to(91));
def(157, fight([['Arkayn Darkrobe', 18]], [[2, 4, yu(4)], [5, 7, yu(2)], [8, 12, fo(3)]], {from:'dark', win:300}));
def(158, psi('The Snow Fairies\u2019 tickling', 124, 243));
def(159, ch('‘Spitter, you lazy lizard!’', ['Ignore the voice', 107], ['Imitate the lisp and go in', 226], ['Rush in with your sword', 3]));
def(160, to(154));
def(161, to(9));
def(162, vig(-3, 'the halberd'), to(94));
def(163, vig(-2, 'the door'), stat('agi', -1, 'a bruised shoulder'), ch('A dusty chamber: a bronze chest and a bronze suit of armor.', ['Leave and continue', 150], ['Inspect the chest', 176]));
def(164, note('The Zombies talk of Rumpole the Dwarf and the Witch\u2019s pin-stuck doll.'), to(254));
def(165, ch('Merriment behind the door in the left-hand wall.', ['Go in', 102], ['Back to the library: the central exit', 205], ['Back to the library: the right-hand passage', 256]));
def(166, DEATH('You have drunk human blood with the Vampires.'));
def(167, ch('An Ogre gnaws a thighbone.', ['Back out and return', 128], ['Rush in and fight', 193], ['Offer it Werewolf wine', 40, 'has:jar of Werewolf wine']));
def(168, to(150));
def(169, fight([['First Ruffian', 6], ['Second Ruffian', 9], ['Third Ruffian', 9]], [[2, 3, yu(9)], [4, 5, yu(6)], [6, 7, yu(3)], [8, 12, fo(3)]], {winAt:'one', carry:'ruff', win:251}));
def(170, drop('Shambol Eyehawk\u2019s staff'), flag('hawk'), normal('psi', 1), to(246));
def(171, has('thighbone', [to(44)], [to(215)]));
def(172, ch('A sleeping Witch; a broomstick, a desk of papers.', ['Search the room', 23], ['Close the door and tiptoe on', 43]));
def(173, to(259));
def(174, ch('Three tunnels; a roar from the central one.', ['Left', 250], ['Right', 185], ['Straight on', 218]));
def(175, DEATH('The dagger plunges into your heart.'));
def(176, fight([['Bronze Warrior', 15]], [[2, 6, yu(4)], [7, 9, {fn:'shock', what:'the Bronze Warrior loses 3 VIGOR and you lose 1 VIGOR from the shock'}], [10, 12, fo(3)]], {flee:{to:150}, win:168}));
def(177, flag('noHorse'), to(258));
def(178, has('Basilisk\u2019s head', [to(238)], [to(29)]));
def(179, fight([['Lizard Man', 9]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:201}));
def(180, drop('silver ring with a blue gem'), item('Gauntlet of Weakness'), note('Gauntlet of Weakness: −2 on all your combat rolls from now on.'), to(267));
def(181, fight([['Lizard Man', 9]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:62}));
def(182, ch('‘I thought the path word wath Thadowth today…’ Note down the real password if you can guess it.', ['Note the password', [fn('pw')]], ['Note nothing', []]), to(159));
def(183, ch('The Basilisk is dead.', ['Pass on into the next chamber', 206], ['Take the monster\u2019s head', 122]));
def(184, ch('The Knight\u2019s Rest.', ['Talk to the Innkeeper', 51], ['Join the Ruffians\u2019 game of dice', 86], ['Leave and go on to Shadow Keep', 78]));
def(185, fn('mark'), fight([['Giant Rat', 12]], [[2, 5, yu(3)], [6, 12, fo(3)]], {win:[fn('rat')]}));
def(186, fight([['Giant Spider', 6]], [[2, 2, {die:'The spider\u2019s poison kills you.'}], [3, 5, yu(3)], [6, 12, fo(3)]], {win:39}));
def(187, drop('Potion of Invisibility'), ch('You are invisible; the Dwarf peers about.', ['A free blow at him', 199], ['Slip past to one of the three exits', 84]));
def(188, DEATH('The Vampires overwhelm you.'));
def(189, to(270));
def(190, to(121));
def(191, to(27));
def(192, ch('A friendly mastiff snuffles at a wall.', ['Continue through the empty room', 53], ['See what the dog is interested in', 38]));
def(193, agi('The Ogre sneezes pepper at you', 236, 19));
def(194, ch('A dagger glints on the sideboard.', ['Pick up the dagger', 245], ['Go on without it', 65]));
def(195, ch('Flat, monotone voices behind the door.', ['Go through the door', 219], ['Pull the lever by the stone block', 259]));
def(196, drop('ball of string'), unflag('string'), to(185));
def(197, agi('The stone block swings at you', 249, 126));
def(198, psi('Pins and needles from the Dwarf\u2019s spell', 12, 280));
const DW199 = v => { const f = fight([['Dwarf', v]], [[2, 3, yu(6)], [4, 7, yu(3)], [8, 12, fo(3)]], {win:74}); f.foes[0].vig0 = 6; return f; };
def(199, iff('rul:r199=b', [note('Your free blow costs the Dwarf 3 VIGOR.'), DW199(3)], [DW199(6)]));
def(200, to(225));
def(201, take('Take what you like', 1, ['bronze key']), item('phial of black liquid'), to(95));
def(202, item('Shambol Eyehawk\u2019s staff', 'acorn'), note('Shambol\u2019s riddle: choose that which will be burnt by fire and line the box in which you\u2019ll one day lie.'), to(121));
def(203, drop('jar of Werewolf wine'), ch('She pours the wine into a jeweled goblet.', ['Pass safely through the door', 65], ['Wait for the wine to take effect', 263]));
def(204, to(50));
def(205, ch('A small hall; a covered dish of bats\u2019 wings.', ['The doorway in front', 270], ['The left-hand door', 13]));
def(206, ch('A hunched, cowled figure at a table.', ['Creep up and investigate', 178], ['Slip past to the oak door', 235]));
def(207, iff('f:pw', [to(164)], [to(282)]));
def(208, ch('The Lizard Man rushes in.', ['Fight him', 181], ['Pull the lever', 147]));
def(209, to(290));
def(210, ch('She wants something valuable for the gauntlet: your ring.', ['Exchange the ring for the gauntlet', 180, 'has:silver ring with a blue gem'], ['Refuse', 217]));
def(211, take('Take what you like', 1, ['skeletal rider\u2019s parchment']), to(27));
def(212, agi('A net drops towards you', 133, 144));
def(213, has('Throwing Dagger', [to(32)], [to(198)]));
def(214, fight([['First Ruffian', 6], ['Second Ruffian', 9], ['Third Ruffian', 9]], [[2, 3, yu(3)], [4, 12, fo(3)]], {from:'ruff', win:41}));
def(215, fight([['Minotaur', 12]], [[2, 4, yu(6)], [5, 7, yu(3)], [8, 12, fo(3)]], {win:85}));
def(216, fight([['Major-Domo Ghoul', 9]], [[2, 3, yu(6)], [4, 6, yu(2)], [7, 12, fo(3)]], {win:165}));
def(217, psi('A hideous shriek', 112, 68));
def(218, fight([['Minotaur', 12]], [[2, 3, yu(6)], [4, 6, yu(3)], [7, 12, fo(3)]], {win:228}));
def(219, iff('f:pw', [to(173)], [to(127)]));
def(220, drop('Troll\u2019s bowling ball'), to(65));
def(221, flag('noHorse'), fn('charon'), to(69));
def(222, ch('A golden egg in the nest.', ['Pick up the golden egg', 113], ['Look for an exit', 286]));
def(223, to(39));
def(224, ch('Which will you use?', ['The Potion of Invisibility', 277, 'has:Potion of Invisibility'], ['The Throwing Dagger', 21, 'has:Throwing Dagger'], ['The ring from King Valafor\u2019s servant', 232, 'has:silver ring with a blue gem'], ['None: rush at Darkrobe', 61]));
def(225, ch('Sparkling gems and two jeweled scimitars.', ['Approach the gems', 100], ['Edge past into the next room', 87]));
def(226, roll('One blow before he reaches the lever: one die', 1, [[1, 2, 117], [3, 6, 208]]));
def(227, fight([['Zombie Hawk', 9]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:246}));
def(228, item('bull\u2019s horns'), ch('The Minotaur\u2019s horns are in your belt.', ['Go back to the Ogre\u2019s room', 293], ['Through the door at the back', 131]));
def(229, vig(-2, 'the Cadaver\u2019s dagger'), fight([['Cadaver', 9]], [[2, 7, yu(3)], [8, 12, fo(3)]], {win:196}));
def(230, fight([['Ruffian', 9]], [[2, 4, yu(3)], [5, 12, fo(3)]], {win:284}));
def(231, ch('The dog rushes out to snuffle at a wall.', ['Continue through the empty room', 53], ['See what the dog is interested in', 38]));
def(232, to(281));
def(233, ch('A misshapen Dwarf writes at a distant desk.', ['Throw the Throwing Dagger', 90, 'has:Throwing Dagger'], ['Do not', 66]));
def(234, to(18));
def(235, to(136));
def(236, ch('The Ogre is bent double sneezing.', ['Rush past it through the door behind the table', 261], ['Hit it while it is helpless', 141]));
def(237, ch('Dangling by your hair beneath the Witch\u2019s broomstick.', ['Yell out and wake her', 92], ['Endure the agony a little longer', 274]));
def(238, DEATH('The Basilisk\u2019s reflected gaze turns you to stone.'));
def(239, agi('A deluge of kitchen slops', 134, 252));
def(240, fight([['Ghoul', 12]], [[2, 6, {fn:'ghoul', what:'you are hit and lose 3 VIGOR (four such wounds paralyze you)'}], [7, 12, fo(3)]], {win:244, lose:255}));
def(241, DEATH('You have become a Ghoul.'));
def(242, fight([['Giant Spider', 6]], [[2, 2, {die:'The spider\u2019s poison kills you.'}], [3, 5, yu(3)], [6, 12, fo(3)]], {win:223}));
def(243, DEATH('You fall from the ledge, giggling.'));
def(244, ch('The moonlit courtyard; an obelisk to your left.', ['Cross the courtyard to the tower', 6], ['Look closer at the obelisk', 276]));
def(245, item('Throwing Dagger'), to(65));
def(246, ch('Three doors: iron, gold and wood.', ['The iron door', 4], ['The gold door', 96], ['The wooden door', 106]));
def(247, to(57));
def(248, to(61));
def(249, to(254));
def(250, ch('A young man chained to the wall begs to be freed.', ['Ignore him: through the archway', 75], ['Set him free', 171]));
def(251, fight([['First Ruffian', 6], ['Second Ruffian', 9], ['Third Ruffian', 9]], [[2, 3, yu(6)], [4, 5, yu(3)], [6, 12, fo(3)]], {from:'ruff', carry:'ruff', winAt:'one', flee:{to:15}, win:214}));
def(252, vig(-2, 'the fall'), to(257));
def(253, DEATH('You end in one of the Wizard\u2019s vats.'));
def(254, unflag('bronze'), note('The Bronze Warrior falls through the floor and is wrecked.'), to(88));
def(255, DEATH('The ghoulish gatekeeper feasts on you.'));
def(256, ch('A dozen pale gentlemen sipping red wine.', ['Hide behind the screen', 11], ['Join the gentlemen', 294], ['Back to the library: the central passageway', 205], ['Back to the library: the left-hand one', 148]));
def(257, agi('The Orc is about to pour the slops', 289, 89));
def(258, fight([['First Troll', 9], ['Second Troll', 12]], [[2, 3, yu(6)], [4, 5, yu(3)], [6, 12, fo(3)]], {winAt:'one', carry:'trolls', win:[ch('One Troll is down.', ['FLEE onwards over the bridge', [{t:'flee', how:'roll', to:'69'}]], ['Fight the other one', 103])]}));
def(259, agi('The stone block swings at you', 45, 126));
def(260, ch('A bronze suit of armor steps forward with a pole-axe.', ['Talk to it', 67], ['Back out and continue down the corridor', 150]));
def(261, ch('Three tunnels; a distant roar.', ['Left', 250], ['Right', 185], ['Straight on', 218]));
def(262, fight([['Small Dragon', 15]], [[2, 4, yu(5)], [5, 7, yu(3)], [8, 12, fo(3)]], {win:222}));
def(263, to(10));
def(264, ch('A stone block, a lever on the left, a door on the right.', ['Ask the Bronze Warrior to pull the lever', 118], ['Pull the lever yourself', 197], ['Listen at the door', 8], ['Have a look around', 275]));
def(265, ch('Bats fly after you.', ['Stop and face them', 77], ['Try to outdistance them', 188]));
def(266, vig(-4, 'the grille'), to(213));
def(267, ch('Arkayn Darkrobe, scythe in hand.', ['Rush in on him at once', 61], ['Use one of your items first', 224]));
def(268, fight([['Werewolf', 12]], [[2, 6, yu(3)], [7, 12, fo(3)]], {flee:{to:27, after:3}, win:123}));
def(269, to(87));
def(270, to(287));
def(271, ch('The skeletal rider lies in a heap of bones.', ['Go on', 27], ['Examine the remains', 211]));
def(272, fight([['Arkayn Darkrobe', 18]], [[2, 4, yu(4)], [5, 7, yu(2)], [8, 10, fo(4)], [11, 12, fo(10)]], {from:'dark', win:300}));
def(273, fight([['Young Man', 9]], [[2, 2, {die:'Tangled in the net, you are finished off.'}], [3, 6, yu(3)], [7, 12, fo(3)]], {win:60}));
def(274, to(43));
def(275, ch('The scratches show the block swings toward the lever.', ['Ask the Bronze Warrior to pull the lever', 118], ['Pull the lever yourself', 197], ['Listen at the door', 8]));
def(276, ch('A bird of prey atop the tower; a demon-carved obelisk.', ['Keep to the shadows round to the tower', 246], ['Examine the obelisk', 295]));
def(277, drop('Potion of Invisibility'), fight([['Arkayn Darkrobe', 15]], [[2, 2, {die:'The scythe\u2019s spell paralyses you.'}], [3, 4, yu(4)], [5, 7, yu(2)], [8, 10, fo(3)], [11, 12, fo(6)]], {rounds:2, after:[to(298)], carry:'dark', win:300}));
def(278, ch('Charon asks for a scroll that opens locked portals.', ['Give him the parchment', [drop('skeletal rider\u2019s parchment'), to(221)], 'has:skeletal rider\u2019s parchment'], ['Draw your sword and command him', 204]));
def(279, ch('The skeletal rider lies in a heap of bones.', ['Go on', 27], ['Examine the remains', 211]));
def(280, DEATH('The Dwarf\u2019s spell paralyzes you.'));
def(281, agi('Black lightning', 272, 99));
def(282, fight([['Zombie', 9]], [[2, 5, yu(3)], [6, 12, fo(3)]], {win:14}));
def(283, DEATH('You are turned to stone.'));
def(284, vig(6, 'food and mead with the Knight'), gold(7, 'the Ruffians'), item('locket with a strand of golden hair'), to(78));
def(285, ch('Which will you use?', ['A Throwing Dagger', 7, 'has:Throwing Dagger'], ['A Potion of Invisibility', 187, 'has:Potion of Invisibility'], ['The Clay Doll', 97, 'has:clay doll of a Dwarf'], ['None: rush into the room', 66]));
def(286, agi('The jump down to the vestibule', [], [vig(-2, 'a twisted ankle'), stat('agi', -1, 'a twisted ankle')]), to(65));
def(287, ch('A raven-haired lady offers a gauntlet of strength.', ['Accept it', 210], ['Refuse it', 30]));
def(288, to(186));
def(289, fight([['Orc', 12]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:71}));
def(290, has('bronze key', [to(108)], [to(24)]));
def(291, ch('The tree\u2019s branches bend in to crush you.', ['Cut yourself free', 145], ['Risk jumping', 49]));
def(292, psi('A ghost leaps from a grave', 132, 104));
def(293, has('ball of string', [to(128)], [to(185)]));
def(294, ch('A waiter offers you red wine.', ['Drink', 166], ['Listen to their conversation first', 33]));
def(295, fight([['Demons', 12]], [[2, 2, yu(12)], [3, 3, yu(9)], [4, 4, yu(6)], [5, 5, yu(3)], [6, 12, fo(3)]], {win:246}));
def(296, fight([['Dwarf', 9]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:74}));
def(297, has('Rat Poison Antidote', [to(135)], [to(31)]));
def(298, has('silver ring with a blue gem', [to(160)], [to(110)]));
def(299, DEATH('The Dragon\u2019s breath burns you.'));
def(300, end('won', 'Darkrobe is gone, and the sun rises over Lalassa.'));

const FN = {
  /* 86: stake up to 5 Gold Pieces on one die; a 6 wins twice the stake */
  gamble(c, st, H){ const g = H.num(c.gold); if(g < 1){ H.say(c, 'You have no gold to stake.'); return; }
    return [{t:'num', q:'Your stake (up to 5 Gold Pieces)', k:'stake', min:1, max:Math.min(5, g), btn:'Stake it'},
      roll('One die: a 6 wins twice your stake; 1 to 5 loses it', 1, [[1, 5, [fn('stake', {w:0})]], [6, 6, [fn('stake', {w:1})]]])]; },
  stake(c, st, H){ const n = Math.max(0, Math.min(H.num(c.sf.stake), H.num(c.gold))); if(st.w){ c.gold = H.num(c.gold) + 2 * n; H.say(c, `You win ${2 * n} Gold Pieces (${c.gold}).`); }
    else { c.gold = H.num(c.gold) - n; H.say(c, `You lose your stake of ${n} Gold Pieces (${c.gold} left).`); } },
  /* 50: the toll box; 120: your gold back from it */
  toll(c, st, H){ c.sf.toll = H.num(c.gold); c.gold = 0; H.say(c, `You put ${c.sf.toll} Gold Pieces in the box.`); },
  tollBack(c, st, H){ const n = H.num(c.sf.toll); if(n > 0){ return [ch(`Your ${n} Gold Pieces are in the toll box.`, ['Take them back', [gold(n, 'the toll box'), fn('tollDone')]], ['Leave them', [fn('tollDone')]])]; } },
  tollDone(c){ delete c.sf.toll; },
  /* 221: Charon leaves you one coin */
  charon(c, st, H){ const g = H.num(c.gold); if(g > 1){ c.gold = 1; H.say(c, `All your gold but one coin is gone (${g - 1} Gold Pieces lost).`); } },
  /* 113: the golden egg (1000 Gold Pieces) costs everything in the backpack and 1 AGILITY */
  egg(c, st, H){ const keep = ['sword', 'armour', 'backpack', 'silver ring with a blue gem', 'Gauntlet of Weakness', 'Basilisk\u2019s head'];
    const gone = c.inv.filter(x => !keep.includes(x)); c.inv = c.inv.filter(x => keep.includes(x)); c.inv.push('golden egg (worth 1000 Gold Pieces)');
    H.say(c, gone.length ? `You leave behind: ${gone.join(', ')}.` : 'Your backpack was empty.'); H.chg(c, 'agi', -1, {why:'the weight of the egg'}); },
  /* 182: the password the Lizard Man let slip */
  pw(c, st, H){ c.sf.pw = true; H.say(c, 'You note the password: Shadows.'); },
  /* 185: a bite from the Giant Rat poisons you (297) */
  mark(c, st, H){ c.sf.vigMark = H.num(c.vig); },
  rat(c, st, H){ const hurt = H.num(c.vig) < H.num(c.sf.vigMark); delete c.sf.vigMark; return [to(hurt ? 297 : 91)]; },
  /* fight rows that do two things */
  shock(c, st, H, f){ const x = f.list.find(y => y.vig > 0); x.vig -= 3; H.chg(c, 'vig', -1, {why:'the electric shock'}); f.last = `${x.n} loses 3 VIGOR; the shock costs you 1 VIGOR.`; H.say(c, f.last); },
  asp(c, st, H, f){ const x = f.list.find(y => y.vig > 0); x.vig -= 3; c.sf.asp = H.num(c.sf.asp) + 1;
    if(c.sf.asp >= 2){ return [die('A second asp bite: the venom kills you.')]; } f.last = `${x.n} loses 3 VIGOR, but an asp bites you: a second bite will kill you.`; H.say(c, f.last); },
  ghoul(c, st, H, f){ H.chg(c, 'vig', -3, {why:'the Ghoul'}); c.sf.ghoul = H.num(c.sf.ghoul) + 1; f.last = `The Ghoul wounds you (${c.sf.ghoul} of 4): you lose 3 VIGOR.`; H.say(c, f.last);
    if(c.sf.ghoul >= 4){ H.say(c, 'Four wounds: you are paralyzed.'); return 'dead'; } }
};
const book = {id:'gd:3', sys:'gd', title:'The Lord of Shadow Keep', series:'Golden Dragon', start:'1', S, fn:FN,
  startLine:'Night on the road to Shadow Keep, with King Valafor\u2019s sword.',
  kit:['sword', 'armour', 'backpack', 'silver ring with a blue gem'], gold:8,
  pregens:[{name:'Lucas Starkiller', vig:29, agi:7, psi:6}, {name:'Sir Bergan the Bold', vig:31, agi:6, psi:5}, {name:'Lady Angela Centuri', vig:27, agi:8, psi:7}, {name:'Li Chun the Black Dragon', vig:28, agi:7, psi:8}],
  /* no sword penalty in this book; the Gauntlet of Weakness takes 2 off every combat roll */
  fmod(c, st){ return c.inv.includes('Gauntlet of Weakness') ? -2 : 0; },
  rulings:[
    {k:'r136', q:'At 136, did you wax your armor in the previous room?', why:'No section of the book lets you wax your armor, so the question can only be answered no.', a:'No: go to 142', b:'Treat it as waxed: go to 129'},
    {k:'r199', q:'At 199, does your free blow at the Dwarf cost him VIGOR?', why:'The book gives the free blow but no damage, then lists his VIGOR as 6.', a:'No: he starts at 6 as listed', b:'Yes: 3 off his 6 first'}],
  /* the healing scroll (70): between fights, once */
  uses:[{item:'healing scroll', label:'Read the healing scroll', ok:c => +c.vig < +c.vigN, run:(c, H) => H.chg(c, 'vig', H.num(c.vigN) - H.num(c.vig), {why:'the healing scroll'})}],
  simPool:['ball of string', 'copper key', 'thighbone', 'bronze key', 'Throwing Dagger', 'Potion of Invisibility', 'Rat Poison Antidote', 'jar of Werewolf wine', 'Troll\u2019s bowling ball', 'locket with a strand of golden hair', 'skeletal rider\u2019s parchment', 'Shambol Eyehawk\u2019s staff', 'acorn', 'bull\u2019s horns', 'clay doll of a Dwarf', 'Basilisk\u2019s head', 'healing scroll', 'Gauntlet of Weakness'],
  test(c, t){ return undefined; },
  pdfPage(sec, np){ const n = PG[String(sec)] || 10; return Math.min(np || 999, n); }
};
window.BOOKS.gd3 = book;
})();
