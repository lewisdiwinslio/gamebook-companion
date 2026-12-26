/* Mark Smith and Jamie Thomson, Curse of the Pharaoh (Golden Dragon 5, 1985). Sections 1 to 301. Game mechanics only: no text from the book
   is reproduced here; read each section in your copy. Step types are run by gdg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const PG={"1": 9, "2": 10, "3": 10, "4": 10, "5": 10, "6": 10, "7": 10, "8": 11, "9": 11, "10": 11, "11": 11, "12": 11, "13": 12, "14": 12, "15": 12, "16": 13, "17": 13, "18": 13, "19": 13, "20": 14, "21": 14, "22": 14, "23": 14, "24": 15, "25": 15, "26": 15, "27": 15, "28": 15, "29": 16, "30": 16, "31": 16, "32": 16, "33": 16, "34": 17, "35": 17, "36": 18, "37": 18, "38": 18, "39": 18, "40": 18, "41": 18, "42": 19, "43": 19, "44": 19, "45": 19, "46": 19, "47": 19, "48": 19, "49": 20, "50": 21, "51": 21, "52": 21, "53": 21, "54": 21, "55": 21, "56": 22, "57": 22, "58": 22, "59": 22, "60": 23, "61": 23, "62": 24, "63": 24, "64": 24, "65": 24, "66": 25, "67": 26, "68": 26, "69": 26, "70": 26, "71": 26, "72": 27, "73": 27, "74": 27, "75": 27, "76": 27, "77": 28, "78": 28, "79": 28, "80": 28, "81": 28, "82": 29, "83": 29, "84": 30, "85": 30, "86": 30, "87": 30, "88": 30, "89": 31, "90": 31, "91": 31, "92": 31, "93": 31, "94": 32, "95": 32, "96": 32, "97": 32, "98": 33, "99": 33, "100": 34, "101": 34, "102": 34, "103": 34, "104": 34, "105": 35, "106": 36, "107": 36, "108": 36, "109": 37, "110": 37, "111": 37, "112": 37, "113": 37, "114": 37, "115": 37, "116": 38, "117": 39, "118": 39, "119": 39, "120": 39, "121": 39, "122": 40, "123": 40, "124": 40, "125": 40, "126": 41, "127": 41, "128": 41, "129": 41, "130": 42, "131": 43, "132": 43, "133": 43, "134": 43, "135": 43, "136": 43, "137": 44, "138": 44, "139": 44, "140": 45, "141": 45, "142": 46, "143": 46, "144": 46, "145": 47, "146": 47, "147": 47, "148": 47, "149": 48, "150": 48, "151": 48, "152": 48, "153": 48, "154": 49, "155": 49, "156": 49, "157": 50, "158": 50, "159": 50, "160": 50, "161": 51, "162": 51, "163": 52, "164": 52, "165": 52, "166": 52, "167": 52, "168": 52, "169": 52, "170": 53, "171": 53, "172": 53, "173": 53, "174": 53, "175": 54, "176": 54, "177": 54, "178": 55, "179": 55, "180": 56, "181": 56, "182": 56, "183": 56, "184": 57, "185": 57, "186": 57, "187": 58, "188": 58, "189": 58, "190": 58, "191": 59, "192": 59, "193": 59, "194": 60, "195": 60, "196": 61, "197": 61, "198": 61, "199": 61, "200": 61, "201": 62, "202": 62, "203": 62, "204": 62, "205": 62, "206": 62, "207": 62, "208": 63, "209": 63, "210": 64, "211": 64, "212": 65, "213": 65, "214": 65, "215": 65, "216": 66, "217": 66, "218": 66, "219": 66, "220": 67, "221": 67, "222": 67, "223": 67, "224": 67, "225": 68, "226": 68, "227": 69, "228": 69, "229": 69, "230": 69, "231": 69, "232": 70, "233": 70, "234": 70, "235": 70, "236": 70, "237": 71, "238": 71, "239": 71, "240": 71, "241": 71, "242": 72, "243": 73, "244": 73, "245": 73, "246": 73, "247": 73, "248": 73, "249": 74, "250": 74, "251": 74, "252": 74, "253": 75, "254": 75, "255": 75, "256": 75, "257": 75, "258": 76, "259": 76, "260": 76, "261": 77, "262": 77, "263": 77, "264": 77, "265": 77, "266": 78, "267": 78, "268": 78, "269": 79, "270": 79, "271": 79, "272": 80, "273": 80, "274": 80, "275": 80, "276": 80, "277": 81, "278": 81, "279": 81, "280": 81, "281": 81, "282": 82, "283": 82, "284": 82, "285": 82, "286": 82, "287": 82, "288": 83, "289": 83, "290": 83, "291": 83, "292": 83, "293": 84, "294": 84, "295": 84, "296": 84, "297": 85, "298": 86, "299": 86, "300": 86, "301": 86};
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
const TABLET = 'half a stone tablet', CARPET = 'flying carpet', LEVIT = 'Potion of Levitation', SWIFT = 'Potion of Swiftness', STAFF = 'glowing staff', ROPE = 'magical rope', WATER = 'water bottle';
const JAG = [[2, 6, yu(3)], [7, 12, fo(3)]];
def(1, to(65));
def(2, vig(2, 'a sip of water'), to(294));
def(3, vig(-3, 'the fall'), stat('agi', -1, 'the fall'), ch('At the foot of the wall.', ['Climb again with all your equipment', 67], ['Leave it hidden and climb without it', 24]));
def(4, drop(CARPET), to(56));
def(5, to(36));
def(6, ch('‘Noon is the best time to enter the Tomb.’', ['Pay another Gold Piece and ask again', [gold(-1), to(280)], 'gold>=1'], ['Go on', 275]));
def(7, ch('The old man is the ghost of a priest of the demon Bos.', ['Pay another Gold Piece and ask again', [gold(-1), to(280)], 'gold>=1'], ['Go on', 275]));
def(8, fn('staffBolt', {n:2}), fight([['Ipo, the Coiled Shadowy Horror', 12]], [[2, 2, {die:'Its burning venom blinds you.'}], [3, 7, yu(4)], [8, 12, fo(3)]], {win:93}));
def(9, item('burning torch'), to(283));
def(10, to(190));
def(11, fight([['Second Jaguar', 12]], JAG, {win:68}));
def(12, ch('The circular room of the statue, nearly noon.', ['Look for secret doors', 180], ['Wait a few minutes', 50]));
def(13, DEATH('The mummy bears you down.'));
def(14, to(35));
def(15, to(283));
def(16, ch('The tattooed assassin questions you.', ['Tell him everything and show the tablet', 120], ['Hide the tablet under the carpet', 26]));
def(17, to(186));
def(18, fight([['Sculpted Warrior', 9]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:269}));
def(19, fight([['The Bazaar Swordsman', 9]], [[2, 7, yu(3)], [8, 12, fo(3)]], {win:259}));
def(20, roll('Lost among the dunes: one die', 1, [[1, 2, 182], [3, 4, 232], [5, 6, 39]]));
def(21, ch('Which will you use?', ['A Potion of Levitation', 153, 'has:' + LEVIT], ['A flying carpet', 188, 'has:' + CARPET], ['Try running across the hall', 177]));
def(22, full('the pool'), to(147));
def(23, fight([['Second Jaguar', 12]], JAG, {win:230}));
def(24, fn('stash'), to(128));
def(25, ch('A rectangular hall; a staircase and a doorway.', ['Go up the central staircase', 256], ['Read what is written over the doorway', 106]));
def(26, to(102));
def(27, DEATH('The demon Bos has his revenge.'));
def(28, ch('Gabbad\u2019s house: the door is barred.', ['Climb the wall with all your equipment', 42], ['Leave your equipment hidden and climb without it', 24]));
def(29, to(186));
def(30, fn('staffBolt', {n:1}), to(62));
def(31, to(12));
def(32, agi('Snatch your hand from the scorpions', 98, 82));
def(33, fight([['Assassin', 9]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:195}));
def(34, ch('You need the other half of the tablet, a magical rope and a glowing staff.', ['Pay another Gold Piece and ask again', [gold(-1), to(130)], 'gold>=1'], ['Go on', 14]));
def(35, ch('The circular room, with arrow-riddled skeletons.', ['Look for a secret exit', 180], ['Wait for the beam to strike the statue at midday', 176]));
def(36, has(SWIFT, [to(77)], [to(125)]));
def(37, ch('A gaunt man in a leopard-skin cloak whistles over the dunes.', ['Wait for him', 88], ['Avoid him', 20]));
def(38, to(19));
def(39, iff('has:' + WATER, [], [vig(-3, 'thirst')]), to(46));
def(40, DEATH('The wall of stakes impales you.'));
def(41, DEATH('The demon from the pot devours you.'));
def(42, agi('Teetering on the wall', 63, 3));
def(43, to(229));
def(44, DEATH('The boulder crushes you.'));
def(45, ch('How will you cross?', ['An unused flying carpet', 213, 'has:' + CARPET], ['A Potion of Levitation', 135, 'has:' + LEVIT], ['Try to jump', 254]));
def(46, to(190));
def(47, to(261));
def(48, ch('Back in the bazaar.', ['Talk to the children', 190], ['Watch the fire-eater', 210], ['Go to the inn', 123]));
def(49, ch('The assassins wait for you to act.', ['Search the walls for a secret doorway', 110], ['Wait until noon', 155]));
def(50, to(283));
const GLOVES = 'pair of snake-proof gloves', FLUTE = 'ornate ivory flute', EYE = 'crystal eye', MEDAL = 'gold medallion', URN = 'urn';
def(51, vig(-3, 'the snake'), to(146));
def(52, psi('A bolt of energy leaps from the staff', 206, 295));
def(53, fight([['Giant Beetle', 15]], [[2, 2, {die:'The beetle\u2019s mandibles close over your head.'}], [3, 6, yu(3)], [7, 12, fo(3)]], {win:64}));
def(54, to(90));
def(55, ch('Thrown out into the square.', ['Go back to the inn', 285], ['Go to the children in the square', 190]));
def(56, ch('A sphinx with an offering bowl of gold coins.', ['Reach in for some coins', 76], ['Throw in one Gold Piece', [gold(-1), to(130)], 'gold>=1'], ['Ignore the sphinx', 31]));
def(57, fight([['The Eater of Hearts', 15]], [[2, 2, {die:'It rips the heart from your body.'}], [3, 6, yu(3)], [7, 12, fo(3)]], {win:274}));
def(58, to(288));
def(59, to(297));
def(60, agi('The statue\u2019s arm swings at you', 215, 212));
def(61, ch('‘Go to the shrine room in front of the small pyramid.’', ['Pay another Gold Piece and ask again', [gold(-1), to(130)], 'gold>=1'], ['Go on', 14]));
def(62, ch('A pool with a green light and the Pharaoh\u2019s symbol.', ['Wade into the pool', 22], ['Ignore it and go on', 147]));
def(63, fight([['Shadowy Assailant', 9]], [[2, 6, yu(3)], [7, 12, fo(3)]], {stopAt:3, note:'He surrenders once you have wounded him twice.', win:300}));
def(64, to(242));
def(65, fn('shop'), ch('The rest of the bazaar.', ['Gamble to improve your funds', 218], ['Speak to the children', 190], ['Watch the fire-eater', 210], ['Investigate the inn', 123]));
def(66, has(MEDAL, [to(265)], [to(203)]));
def(67, agi('Overbalancing on the wall again', 63, 3));
def(68, to(236));
def(69, drop(URN), agi('Dive for the closing door', 157, 86));
def(70, has('complete stone tablet', [to(154)], [to(40)]));
def(71, item(EYE), take('Take it?', 1, ['tumbler with a die of sixes']), ch('Where will you put the eye?', ['On the front of your cloak', 291], ['On the back of your cloak', 201], ['In your backpack', 185]));
def(72, ch('A skeletal apparition rolls a die.', ['Run for the far entrance', 162], ['Stop and hear what it wants', 194]));
def(73, has(ROPE, [to(141)], [to(286)]));
def(74, roll('The snake and the gas: one die', 1, [[1, 2, 228], [3, 4, 117], [5, 6, 251]]));
def(75, has(FLUTE, [to(163)], [to(243)]));
def(76, agi('Snatch your hand from the scorpions', 250, 264));
def(77, fn('swift2'));
def(78, fight([['Giant Worm', 15]], [[2, 2, {die:'The Worm swallows you.'}], [3, 7, yu(3)], [8, 12, fo(3)]], {from:'worm', win:299}));
def(79, drop(TABLET), item('complete stone tablet'), to(103));
def(80, ch('You reach the platform.', ['Inspect the casket on the pyramid', 174], ['Skirt round to the other causeway and the west arch', 249]));
def(81, ch('The waiter wants one Gold Piece for the drinks.', ['Pay him', [gold(-1), to(133)], 'gold>=1'], ['You have no money', 55, 'gold<1']));
def(82, vig(-6, 'the scorpion\u2019s poison'), to(275));
def(83, fight([['Oasis Monster', 15]], [[2, 2, {die:'The monster swallows you whole.'}], [3, 6, yu(3)], [7, 12, fo(3)]], {win:5}));
def(84, ch('A hole chipped in the plaster.', ['Look through the hole', 161], ['Continue west', 193]));
def(85, ch('A relief of flute players over the right-hand arch.', ['Pass under it', 75], ['Inspect the left-hand archway', 197]));
def(86, DEATH('The block crushes you.'));
def(87, fight([['Leon', 6], ['Pickpocket', 6]], [[2, 3, yu(6)], [4, 6, yu(3)], [7, 12, fo(3)]], {winAt:'one', carry:'leon', youBelow:6, lose:144, win:253}));
def(88, item(URN), flag('hadUrn'), to(298));
def(89, agi('Flee the boulder', 208, 44));
def(90, ch('A junction.', ['Turn left', 17], ['Straight on under the carved skull', 70]));
def(91, ch('‘Go to the small shrine room in front of the pyramid.’', ['Pay another Gold Piece and ask again', [gold(-1), to(280)], 'gold>=1'], ['Go on', 275]));
def(92, ch('You need the other half of the tablet, a magical rope and a glowing staff.', ['Pay another Gold Piece and ask again', [gold(-1), to(280)], 'gold>=1'], ['Go on', 275]));
def(93, ch('The altar of snakes and the lever.', ['Reach for the lever among the snakes', 258], ['Go up the steep passage ahead', 240], ['Through the right-hand archway', 85], ['Through the left-hand archway', 197]));
def(94, item(FLUTE), has(ROPE, [to(171)], [to(287)]));
def(95, DEATH('The poison kills you.'));
def(96, ch('Leon staggers out of the inn.', ['Slip back into the inn', 123], ['Talk to the children', 190]));
def(97, ch('An ectoplasm monster bursts from the oasis.', ['Drink a Potion of Swiftness and leave Gabbad', [drop(SWIFT), to(107)], 'has:' + SWIFT], ['Give Gabbad one and drink the other', [drop(SWIFT), drop(SWIFT), to(115)], 'swift2'], ['Fight the monster', 83]));
def(98, to(275));
def(99, ch('Nomads on camels watch from a dune.', ['Drop the stone tablet to lure them', 140], ['Keep it', 49]));
def(100, fn('staffBolt', {n:3}), fight([['Ipo, the Coiled Shadowy Horror', 6]], [[2, 2, {die:'Its burning venom blinds you.'}], [3, 7, yu(4)], [8, 12, fo(3)]], {win:93}));
def(101, agi('Leap for the centre of the room', 204, 244));
def(102, to(282));
def(103, to(242));
def(104, ch('The old man glides about outside, calling your name.', ['Look for a secret exit', 180], ['Wait until midday', 15]));
def(105, to(297));
def(106, ch('‘Enter here and conquer thyself.’', ['Enter the room', 252], ['Go up the central staircase', 256]));
def(107, iff('has:' + WATER, [to(237)], [to(272)]));
def(108, roll('The apparition rolled a 4: one die, 4 or more', 1, [[1, 3, 278], [4, 6, 47]]));
def(109, vig(-3, 'the jaguar\u2019s claws'), to(284));
def(110, DEATH('A flight of arrows strikes you down.'));
def(111, DEATH('The crocodile-headed demon bends over you.'));
def(112, gold(2, 'the tribesman'), to(37));
def(113, ch('A sphinx with an offering bowl.', ['Throw a Gold Piece into the bowl', [gold(-1), to(130)], 'gold>=1'], ['Pass down the avenue', 31]));
def(114, to(190));
def(115, to(56));
def(116, item(URN), flag('hadUrn'), to(298));
def(117, has(GLOVES, [to(152)], [to(51)]));
def(118, ch('‘Noon is the best time to enter the tomb.’', ['Pay another Gold Piece and ask again', [gold(-1), to(130)], 'gold>=1'], ['Go on', 14]));
def(119, ch('Out in the street.', ['Talk to the children', 190], ['Watch the fire-eater', 210]));
def(120, DEATH('Thrown into the snake pit.'));
def(121, ch('You shrug off the tiredness.', ['Confront Leon and the pickpocket', 87], ['Ignore it', 28]));
def(122, drop(CARPET), to(62));
def(123, ch('A tribesman offers to guide you for 2 Gold Pieces.', ['Pay and go with him', [gold(-2), to(134)], 'gold>=2'], ['Decline', 10]));
def(124, ch('The shrine room: stone slabs slide down over the doors.', ['Stay in the room', 138], ['Throw down the urn and jump for the door', 69], ['Jump for the door with the urn', 189]));
def(125, fight([['First Jaguar', 9]], [[2, 3, yu(6)], [4, 7, yu(3)], [8, 12, fo(3)]], {note:'Both jaguars attack; you fight the first.', win:23}));
def(126, vig(-2, 'the throw'), to(114));
def(127, fn('gamble'));
def(128, fight([['Shadowy Assailant', 9]], [[2, 6, yu(3)], [7, 12, fo(3)]], {stopAt:3, note:'He surrenders once you have wounded him twice.', win:191}));
def(129, ch('The old man gestures you down the steps.', ['Go down first', 124], ['Flee for the door in the left-hand wall', 137]));
def(130, ch('‘You have bought one question.’', ['The Curse of the Pharaoh', 205], ['The best route into the Lost Tomb', 61], ['The best time to enter the Tomb', 118], ['The equipment you will need', 34]));
def(131, vig(-6, 'the clawed blow'), to(57));
def(132, to(147));
def(133, ch('The belly-dancer comes opposite you.', ['Hand her a Gold Piece', [gold(-1), to(143)], 'gold>=1'], ['Do not', 217]));
def(134, fight([['Tribesman', 9]], [[2, 6, yu(3)], [7, 12, fo(3)]], {flee:{to:37}, win:112}));
def(135, drop(LEVIT), to(66));
def(136, fn('double'), to(256));
def(137, ch('Run more easily without the jar?', ['Drop the jar', 41], ['Carry it', 290]));
def(138, DEATH('The demon from the urn feasts on you.'));
def(139, ch('A rocky gorge with bones; an oasis to the left.', ['Go to the oasis', 158], ['Carry on through the pass', 36], ['Use the flying carpet', 4, 'has:' + CARPET]));
def(140, fight([['Assassin', 9]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:9}));
def(141, ch('The magic rope stands rigid to the ceiling.', ['Climb it', 271], ['Go back and explore the other branch', 238]));
def(142, DEATH('The demon from the urn is loose.'));
def(143, item('phial'), ch('She nods at Leon\u2019s drink.', ['Pour the phial into it', [drop('phial'), to(96)]], ['Carry on drinking', 217]));
def(144, fn('loseGold'), ch('Robbed in the square.', ['Go back to the inn', 285], ['Talk to the children', 190]));
def(145, fight([['First Tomb Robber', 8]], [[2, 6, yu(3)], [7, 12, fo(4)]], {win:234}));
def(146, take('Take the medallion on your sword tip?', 1, [MEDAL]), to(84));
def(147, ch('The hall of asps.', ['Risk running across', 177], ['Use an item', 21]));
def(148, ch('The rope stands rigid to the ankh on the ceiling.', ['Climb it', 271], ['Go back and explore the other passage', 238]));
def(149, has('complete stone tablet', [to(53)], [to(111)]));
def(150, to(186));
def(151, to(283));
def(152, to(146));
def(153, drop(LEVIT), to(200));
def(154, fight([['Giant Worm', 15]], [[2, 2, {die:'The worm\u2019s maw shreds you.'}], [3, 5, {go:'78'}], [6, 12, fo(3)]], {carry:'worm', win:299}));
def(155, fight([['Assassin', 9]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:9}));
def(156, vig(-6, 'the snake\u2019s bite'), to(220));
def(157, to(283));
def(158, ch('Footprints lead to the oasis, none return.', ['Carry on without water, skirting the pass', 164], ['Go up to the oasis', 97]));
def(159, ch('A floor packed with metre-high statues.', ['A Potion of Levitation', 216, 'has:' + LEVIT], ['A flying carpet', 122, 'has:' + CARPET], ['Jump for the clear space in the centre', 244]));
def(160, take('Take the rope?', 1, [ROPE]), to(179));
def(161, ch('Treasure beyond the hole; a gleaming eye-shaped stone.', ['Crawl through', 296], ['Continue west', 193]));
def(162, psi('The ghost\u2019s deathly curse', 261, 278));
def(163, to(90));
def(164, vig(-2, 'dehydration'), to(113));
def(165, iff(['has:' + TABLET, 'has:other half of the stone tablet'], [to(221)], [iff('has:complete stone tablet', [to(221)], [to(245)])]));
def(166, to(193));
def(167, DEATH('The ghostly music holds you until you die.'));
def(168, ch('Run for the small building below?', ['Drop the urn first', 276], ['Run with the urn', 104]));
def(169, take('Lift the medallion?', 1, [MEDAL]), to(84));
def(170, fight([['Cobra Woman', 6]], [[2, 2, {die:'Her venom paralyzes you.'}], [3, 6, yu(3)], [7, 12, fo(3)]], {win:39}));
def(171, ch('The rope rests taut against the ceiling.', ['Climb it', 271], ['Do not', 287]));
def(172, to(179));
def(173, fn('offer'), to(225));
def(174, take('Keep the curious key?', 1, ['curiously shaped key']), to(249));
def(175, fight([['Ipo, the Coiled Shadowy Horror', 24]], [[2, 2, {die:'Ipo\u2019s tongue blinds you, then the deathbite.'}], [3, 7, yu(4)], [8, 12, fo(3)]], {win:93}));
def(176, to(283));
def(177, roll('Sprint across the hall of asps: two dice', 2, [[2, 3, DEATH('The asps\u2019 poison kills you.')], [4, 6, [vig(-6, 'the asps'), to(200)]], [7, 9, [vig(-3, 'an asp'), to(200)]], [10, 12, 200]]));
def(178, fn('bet'), to(19));
def(179, ch('A goblet of wine, golden apples and a sun medallion on a plinth.', ['Pick up the wine and an apple', 74], ['Lift the medallion first', 169], ['Continue down the corridor', 84]));
def(180, DEATH('A hail of arrows strikes you.'));
def(181, to(62));
def(182, fight([['First Hyena', 3], ['Second Hyena', 3], ['Third Hyena', 3], ['Fourth Hyena', 3], ['Fifth Hyena', 3], ['Sixth Hyena', 3]], [[2, 2, {die:'The hyenas bear you down.'}], [3, 4, yu(4)], [5, 6, yu(2)], [7, 12, fo(3)]], {win:219}));
def(183, gold(20, 'the Master Swordsman\u2019s bag'), ch('The crowd lays bets.', ['Lay a bet of twenty Gold Pieces', 178, 'gold>=20'], ['Do not bet', 38]));
def(184, to(186));
def(185, flag('eyeInPack'), to(166));
def(186, ch('The Pharaoh offers two of three gifts.', ['The sword and the sceptre', 222], ['The sword and the stone', 270], ['The sceptre and the stone', 79]));
def(187, fight([['The Dealer', 9]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:119}));
def(188, drop(CARPET), to(200));
def(189, agi('Dive under the block with the urn', 157, 86));
def(190, ch('A small boy in a new cloak offers to take you to Gabbad.', ['Go with the boy', 33], ['Join the people by the fire-eater', [iff('rul:r190=b', [to(214)], [to(210)])]], ['The gambling den', 218], ['The inn', 123]));
def(191, fn('stashLost'), to(105));
def(192, ch('A junction: the Pharaoh\u2019s symbol and a carved skull ahead.', ['Straight on', 149], ['Turn right', 29]));
def(193, ch('Niches of the gods: two plinths, for Bos and for Ipo.', ['Step on to the plinth of Bos', 58], ['Step on to the plinth of Ipo', 132], ['Continue west', 209]));
def(194, has('tumbler with a die of sixes', [to(260)], [to(108)]));
def(195, to(199));
def(196, DEATH('Lost without Gabbad, you die in the sandstorm.'));
def(197, ch('A relief of a skeleton gambling with a warrior.', ['Go under this archway', 72], ['Return to the right-hand archway', 85]));
def(198, vig(6, 'the illusory feast'), to(62));
def(199, to(105));
def(200, has(STAFF, [to(277)], [to(175)]));
def(201, flag('eyeBack'), to(166));
def(202, vig(-3, 'the heat'), to(294));
def(203, to(62));
def(204, agi('Leap again for the door', 263, 18));
def(205, ch('You need the other half of the tablet, lost inside the tomb.', ['Pay another Gold Piece and ask again', [gold(-1), to(130)], 'gold>=1'], ['Go on', 14]));
def(206, item(STAFF), fn('staffSet', {n:2}), ch('A room packed with metre-high statues.', ['Clear a path with an energy bolt', 30], ['Jump for the clear patch in the centre', 101], ['Lift the staff and command the servants', 226]));
def(207, ch('You duck under the statues\u2019 arms.', ['Inspect the casket on the pyramid', 174], ['Skirt round to the other causeway and the west arch', 249]));
def(208, ch('The boulder blocks the corridor.', ['Back to the platform: the right-hand archway', 85], ['The left-hand archway', 197]));
def(209, ch('The underground lake, the causeway and the statues.', ['Round one side of the statues', 60], ['Between the statues', 207], ['Punt the papyrus raft round', 214]));
def(210, ch('Leon, a knight from the North, returns your purse.', ['Go with him to the inn', 81], ['Ask the children for help', 190], ['Wait until he has gone, then go into the inn', 123]));
def(211, vig(3, 'a drink of water'), to(238));
def(212, DEATH('Knocked into the crocodiles.'));
def(213, drop(CARPET), to(66));
def(214, fight([['Crocodile', 12]], [[2, 3, {die:'Your raft is upset among the crocodiles.'}], [4, 6, yu(3)], [7, 10, fo(3)], [11, 12, fo(99)]], {win:80}));
def(215, ch('Safe on the platform.', ['Inspect the casket on the pyramid', 174], ['Skirt round to the west arch', 249]));
def(216, drop(LEVIT), to(62));
def(217, psi('A sudden drowsiness', 121, 16));
def(218, ch('The one-eyed dealer: two Gold Pieces to join the game.', ['Pay and play', [gold(-2), to(127)], 'gold>=2'], ['Leave', 48]));
def(219, iff('has:' + WATER, [], [vig(-3, 'thirst')]), to(190));
def(220, roll('Two dice: your VIGOR or less', 2, [], {k:'v220'}), fn('vigTest'));
def(221, ch('The two halves fit the gap at the foot of the coffin recess.', ['Place them in the niche', 301], ['Step on to the dais instead', 245]));
def(222, ch('The gifts vanish with the Pharaoh.', ['The right-hand exit', 70], ['The left-hand exit', 149]));
def(223, iff(['has:' + ROPE, 'has:' + FLUTE], [to(148)], [to(238)]));
def(224, iff('f:mirror', [to(252)], [flag('mirror'), to(25)]));
def(225, ch('Hemmed in by sculpted figures before a bronze door.', ['Jump for the door', 254], ['Use an item', 45]));
def(226, has(MEDAL, [to(198)], [to(181)]));
def(227, fight([['Tomb Robber', 12]], [[2, 6, yu(3)], [7, 12, fo(4)]], {win:160}));
def(228, vig(-3, 'the fumes'), stat('agi', -1, 'dizziness'), to(146));
def(229, to(186));
def(230, to(56));
def(231, fn('staffBolt', {n:1}), fight([['Ipo, the Coiled Shadowy Horror', 18]], [[2, 2, {die:'Its burning venom blinds you.'}], [3, 7, yu(4)], [8, 12, fo(3)]], {win:93}));
def(232, ch('A lonely mud cottage on the dunes.', ['Approach it', 170], ['Ignore it', 39]));
def(233, ch('You need the other half of the tablet, lost in the tomb.', ['Pay another Gold Piece and ask again', [gold(-1), to(280)], 'gold>=1'], ['Go on', 275]));
def(234, fight([['Second Tomb Robber', 12]], [[2, 6, yu(3)], [7, 12, fo(4)]], {win:160}));
def(235, ch('Two tomb robbers with a rope that stands up by itself.', ['Leap out at them', 227], ['Let them pass', 268]));
def(236, ch('A sphinx with gold in its offering bowl.', ['Reach in for the coins', 32], ['Throw a Gold Piece into the bowl', [gold(-1), to(280)], 'gold>=1'], ['Follow the old man', 275]));
def(237, has(WATER, [vig(2, 'Ahmed\u2019s bottle'), to(116)], [to(272)]));
def(238, iff('f:eyeBack', [to(273)], [to(131)]));
def(239, fn('staffBolt', {n:1}), to(62));
def(240, ch('A boulder rolls down at you.', ['Jump into the gap in the wall', 43], ['Run back down the corridor', 89]));
def(241, ch('Bos the Bone Cracker wants his sacrifice.', ['Offer the magical rope, the flute, the key or the crystal eye', 248, 'has:' + ROPE + '|has:' + FLUTE + '|has:curiously shaped key|has:' + EYE], ['You have none of these', 289, ['!has:' + ROPE, '!has:' + FLUTE, '!has:curiously shaped key', '!has:' + EYE]]));
def(242, ch('The tomb of Kharphut the Mighty.', ['Step on to the dais and inspect the coffin', 245], ['Get out an item first', 165]));
def(243, psi('The ghostly music', 54, 167));
def(244, fight([['Mummified Servant', 9]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:246}));
def(245, DEATH('The walls snap shut over the coffin.'));
def(246, agi('Leap for the door', 263, 18));
def(247, has(FLUTE, [to(73)], [to(94)]));
def(248, fn('offerBos'), to(225));
def(249, ch('A cross passage: a body lies to the left.', ['Go right', 238], ['Go left', 257]));
def(250, to(31));
const KEY = 'curiously shaped key';
def(251, to(146));
def(252, fn('mirrorFight'));
def(253, to(190));
def(254, agi('Jump for the door', 263, 18));
def(255, DEATH('Trapped in the shrine, you die of hunger.'));
def(256, ch('The bronze doors of Bos clang shut behind you.', ['You once carried the old man\u2019s urn but no longer have it', 27, ['f:hadUrn', '!has:' + URN]], ['You still have the urn', 241, 'has:' + URN], ['You never had an urn', 292, '!f:hadUrn']));
def(257, item(FLUTE), ch('An ornate ivory flute beside the body.', ['Screw it together and play it', 73], ['Go back and explore the other branch', 238]));
def(258, has(GLOVES, [to(184)], [to(156)]));
def(259, fn('betWin'), to(59));
def(260, to(261));
def(261, to(192));
def(262, item(STAFF), fn('staffSet', {n:3}), ch('Wooden figures bow towards the door.', ['Clear a path with the staff', 239], ['Command the figures', 226]));
def(263, to(62));
def(264, vig(-6, 'the scorpion\u2019s poison'), to(31));
def(265, vig(6, 'the illusory feast'), to(62));
def(266, ch('Which will you take out?', ['The key', 223, 'has:' + KEY], ['The magic water bottle', 211, 'has:' + WATER], ['Explore the other end of the corridor', 238]));
def(267, ch('A staff in an aura of blue light.', ['Try to pick it up', 52], ['Skirt round it to the door', 159]));
def(268, fight([['Mummy', 12]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:172}));
def(269, to(66));
def(270, drop(TABLET), item('complete stone tablet'), ch('The two halves fit together.', ['The left-hand door', 149], ['The right-hand door', 70]));
def(271, has(KEY, [to(262)], [to(267)]));
def(272, vig(-3, 'thirst'), to(116));
def(273, fight([['The Eater of Hearts', 15]], [[2, 2, {die:'It rips the heart from your body.'}], [3, 6, yu(3)], [7, 12, fo(3)]], {win:274}));
def(274, ch('A dark mirror with no reflection.', ['Step through the mirror', 281], ['Return to the other corridor', 247]));
def(275, ch('The old man leads you up the hill behind the pyramid.', ['Go further with him', 129], ['Do not', 168]));
def(276, DEATH('The demon from the urn rends you.'));
def(277, fn('staffAsk'));
def(278, DEATH('A deadly chill freezes your blood.'));
def(279, ch('Voices round the bend ahead.', ['Douse your light and hide in an alcove', 235], ['Advance boldly', 145]));
def(280, ch('‘You have bought one question.’', ['The old man you are with', 7], ['The Curse of the Pharaoh', 233], ['The best route into the Lost Tomb', 91], ['The best time to enter the Tomb', 6], ['The equipment you will need', 92]));
def(281, fn('mirrorBox'), to(224));
def(282, vig(-3, 'the heat'), to(99));
def(283, to(279));
def(284, fight([['First Jaguar', 9]], [[2, 3, yu(6)], [4, 7, yu(3)], [8, 12, fo(3)]], {note:'Both jaguars attack; you fight the first.', win:11}));
def(285, ch('The proprietor bars the door.', ['Try to re-enter', 126], ['Go over to the children', 190]));
def(286, to(266));
def(287, to(281));
def(288, ch('A chamber with an altar; you are trapped.', ['You once carried the urn but no longer have it', 27, ['f:hadUrn', '!has:' + URN]], ['You still have the urn', 241, 'has:' + URN], ['You never had the urn', 292, '!f:hadUrn']));
def(289, DEATH('Bos devours you as the annual sacrifice.'));
def(290, agi('Elude the mummies and the cobwebs', 151, 13));
def(291, ch('You see in triplicate.', ['Fasten it to the back of your cloak', 201], ['Drop it into your backpack', 185], ['Leave it', 166]));
def(292, ch('A sacrifice on the altar?', ['Offer the rope, the flute, the crystal eye or the key', 173, 'has:' + ROPE + '|has:' + FLUTE + '|has:' + EYE + '|has:' + KEY], ['You have none of these', 255, ['!has:' + ROPE, '!has:' + FLUTE, '!has:' + EYE, '!has:' + KEY]]));
def(293, to(35));
def(294, ch('Two jaguars race towards you.', ['Run with the urn', 109], ['Drop the urn and run', 142], ['Fight them', 284]));
def(295, DEATH('The staff\u2019s bolt sears you.'));
def(296, fight([['Mechanical Scorpion', 12]], [[2, 2, {die:'The scorpion\u2019s poisoned tail kills you.'}], [3, 6, yu(3)], [7, 11, fo(2)], [12, 12, fo(99)]], {win:71}));
def(297, item('desert cloak', WATER), fight([['Assassin', 9]], [[2, 5, yu(3)], [6, 12, fo(3)]], {win:139}));
def(298, has(WATER, [to(2)], [to(202)]));
def(299, to(242));
def(300, ch('Gabbad wants 20 Gold Pieces for his help.', ['Pay him', [gold(-20), to(59)], 'gold>=20'], ['You do not have it', 183, 'gold<20']));
def(301, end('won', 'The Pharaoh\u2019s spirit is freed, and you escape with his jewelled sceptre.'));

const KEEP5 = ['sword', TABLET, 'torch', 'burning torch'];
const SHOP = [[GLOVES, 5], [LEVIT, 5], [WATER, 5], [SWIFT, 2, 'first'], [SWIFT, 2, 'second'], [CARPET, 5]];
const cnt = (c, x) => c.inv.filter(y => y === x).length;
const FN = {
  /* the staff's energy bolts */
  staffSet(c, st, H){ c.sf.bolts = st.n; H.say(c, `The staff holds ${st.n} energy bolts.`); },
  staffBolt(c, st, H){ c.sf.bolts = Math.max(0, H.num(c.sf.bolts) - st.n); if(c.sf.bolts <= 0 || st.n >= 2){ const i = c.inv.indexOf(STAFF); if(c.sf.bolts <= 0 && i >= 0) c.inv.splice(i, 1); } H.say(c, c.sf.bolts > 0 ? `The staff has ${c.sf.bolts} energy bolt${c.sf.bolts > 1 ? 's' : ''} left.` : 'The staff is spent.'); },
  staffAsk(c, st, H){ const b = H.num(c.sf.bolts); return [to(b >= 3 ? 100 : b === 2 ? 8 : 231)]; },
  /* 24, 191: the equipment left behind the tree, then gone */
  stash(c, st, H){ const gone = c.inv.filter(x => !KEEP5.includes(x)); c.inv = c.inv.filter(x => KEEP5.includes(x)); H.say(c, gone.length ? `You hide: ${gone.join(', ')}.` : 'You have nothing else to hide.'); },
  stashLost(c, st, H){ H.say(c, 'Your hidden equipment has vanished: you have only your sword, a torch and the stone tablet.'); },
  /* 65: Ahmed's Emporium */
  shop(c){ const L_ = SHOP.map((s, i) => [s, i]).filter(([s, i]) => !(c.sf.bought || []).includes(i));
    return [ch(`Ahmed\u2019s Emporium (you have ${+c.gold || 0} Gold Pieces).`, ...L_.map(([s, i]) => [`Buy the ${s[2] ? s[2] + ' ' : ''}${s[0]} for ${s[1]} Gold Pieces`, [fn('buy', {i})], 'gold>=' + s[1]]), ['Buy nothing more', []])]; },
  buy(c, st, H){ const s = SHOP[st.i]; c.sf.bought = (c.sf.bought || []).concat([st.i]); c.gold = H.num(c.gold) - s[1]; c.inv.push(s[0]); H.say(c, `You buy the ${s[0]} for ${s[1]} Gold Pieces (${c.gold} left).`); return [fn('shop')]; },
  /* 77: two Potions of Swiftness, or one */
  swift2(c){ if(cnt(c, SWIFT) >= 2) return [drop(SWIFT), drop(SWIFT), to(293)]; return [drop(SWIFT), to(196)]; },
  /* 127: the gambling den (the 2 Gold Pieces staked at 218) */
  gamble(){ return [roll('The ivory chips: two dice', 2, [[2, 2, 187], [3, 6, [note('You lose your stake.'), fn('again', {out:48})]], [7, 11, [gold(4, 'twice your stake'), fn('again', {out:119})]], [12, 12, [gold(10, 'the jackpot'), fn('again', {out:119})]]])]; },
  again(c, st){ return [ch('Another game?', ['Stake another two Gold Pieces', [gold(-2), fn('gamble')], 'gold>=2'], ['Leave', st.out])]; },
  /* 136: the Mirror Image's equipment */
  double(c, st, H){ const L_ = c.inv.slice(); c.inv.push(...L_); H.say(c, 'You now have two of each of your items.'); },
  loseGold(c, st, H){ H.say(c, `All ${H.num(c.gold)} of your Gold Pieces are stolen.`); c.gold = 0; },
  /* 173, 248: an item for the altar */
  offer(c){ const L_ = [ROPE, FLUTE, EYE, KEY].filter(x => c.inv.includes(x)); if(!L_.length) return; return [ch('Which item do you place on the altar?', ...L_.map(x => [x, [drop(x)]]))]; },
  offerBos(c){ return FN.offer(c); },
  /* 178, 259: the bet on your fight */
  bet(c, st, H){ c.gold = H.num(c.gold) - 20; c.sf.bet = 20; H.say(c, 'You bet twenty Gold Pieces at two to one.'); },
  betWin(c, st, H){ if(c.sf.bet){ c.gold = H.num(c.gold) + 60; H.say(c, 'Your bet pays: your twenty Gold Pieces back and forty more.'); delete c.sf.bet; } },
  /* 220: two dice against your VIGOR */
  vigTest(c, st, H){ return [to(H.num(c.sf.v220) <= H.num(c.vig) ? 150 : 95)]; },
  /* 281, 224, 252: the Mirror Warrior */
  mirrorBox(c, st, H){ c.sf.mirrorV = H.num(c.vig); H.say(c, `You write ${c.sf.mirrorV} in the VIGOR box at 224.`); },
  mirrorFight(c, st, H){ const v = H.num(c.sf.mirrorV) || H.num(c.vig); return [fight([['Mirror Warrior', v]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:136})]; }
};
const book = {id:'gd:5', sys:'gd', title:'Curse of the Pharaoh', series:'Golden Dragon', start:'1', S, fn:FN,
  startLine:'Twilight in the bazaar of Arkos, with half a stone tablet in your belt.',
  kit:['sword', TABLET, 'torch'], gold:30,
  pregens:[{name:'Lucas Starkiller', vig:29, agi:8, psi:6}, {name:'Sir Bergan the Bold', vig:31, agi:6, psi:7}, {name:'Lady Angela Centuri', vig:27, agi:8, psi:8}, {name:'Li Chun the Black Dragon', vig:28, agi:7, psi:7}],
  test(c, t){ if(t === 'swift2') return cnt(c, SWIFT) >= 2; return undefined; },
  rulings:[{k:'r190', q:'At 190, where does joining the crowd by the fire-eater lead?', why:'The book prints 214, which is the papyrus raft on the underground lake; the fire-eater is at 210.', a:'To 210, the fire-eater', b:'To 214, as printed'}],
  simPool:[CARPET, LEVIT, SWIFT, SWIFT, STAFF, ROPE, WATER, GLOVES, FLUTE, EYE, MEDAL, URN, KEY, 'complete stone tablet', 'tumbler with a die of sixes'],
  pdfPage(sec, np){ const n = PG[String(sec)] || 10; return Math.min(np || 999, n); }
};
window.BOOKS.gd5 = book;
})();
