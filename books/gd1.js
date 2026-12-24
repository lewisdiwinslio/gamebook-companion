/* Dave Morris, Crypt of the Vampire (Golden Dragon 1, 1984). Sections 1 to 290. Game mechanics only: no text from the book
   is reproduced here; read each section in your copy. Step types are run by gdg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const PG={"1": 7, "2": 8, "3": 8, "4": 8, "5": 8, "6": 8, "7": 8, "8": 8, "9": 9, "10": 9, "11": 9, "12": 9, "13": 9, "14": 9, "15": 10, "16": 11, "17": 11, "18": 11, "19": 11, "20": 12, "21": 12, "22": 12, "23": 12, "24": 12, "25": 13, "26": 13, "27": 13, "28": 13, "29": 13, "30": 13, "31": 13, "32": 14, "33": 14, "34": 15, "35": 15, "36": 15, "37": 15, "38": 15, "39": 15, "40": 16, "41": 16, "42": 16, "43": 16, "44": 17, "45": 17, "46": 17, "47": 17, "48": 17, "49": 17, "50": 17, "51": 18, "52": 18, "53": 18, "54": 19, "55": 19, "56": 19, "57": 19, "58": 19, "59": 19, "60": 19, "61": 20, "62": 20, "63": 20, "64": 21, "65": 21, "66": 21, "67": 21, "68": 21, "69": 22, "70": 22, "71": 23, "72": 23, "73": 23, "74": 24, "75": 24, "76": 24, "77": 24, "78": 24, "79": 24, "80": 25, "81": 25, "82": 25, "83": 26, "84": 26, "85": 26, "86": 26, "87": 26, "88": 27, "89": 27, "90": 27, "91": 28, "92": 28, "93": 28, "94": 28, "95": 29, "96": 29, "97": 29, "98": 29, "99": 29, "100": 30, "101": 30, "102": 31, "103": 31, "104": 31, "105": 31, "106": 31, "107": 31, "108": 32, "109": 32, "110": 32, "111": 33, "112": 33, "113": 33, "114": 34, "115": 34, "116": 34, "117": 34, "118": 34, "119": 35, "120": 35, "121": 36, "122": 36, "123": 36, "124": 36, "125": 37, "126": 37, "127": 37, "128": 37, "129": 37, "130": 38, "131": 38, "132": 39, "133": 39, "134": 39, "135": 39, "136": 40, "137": 40, "138": 40, "139": 40, "140": 40, "141": 41, "142": 41, "143": 42, "144": 42, "145": 42, "146": 42, "147": 42, "148": 42, "149": 43, "150": 43, "151": 44, "152": 44, "153": 44, "154": 44, "155": 45, "156": 45, "157": 45, "158": 45, "159": 45, "160": 45, "161": 46, "162": 46, "163": 46, "164": 47, "165": 47, "166": 47, "167": 47, "168": 48, "169": 48, "170": 48, "171": 48, "172": 48, "173": 48, "174": 48, "175": 49, "176": 49, "177": 49, "178": 49, "179": 50, "180": 50, "181": 50, "182": 51, "183": 51, "184": 51, "185": 51, "186": 51, "187": 51, "188": 51, "189": 52, "190": 52, "191": 53, "192": 53, "193": 53, "194": 53, "195": 53, "196": 53, "197": 54, "198": 54, "199": 54, "200": 55, "201": 55, "202": 55, "203": 56, "204": 56, "205": 56, "206": 56, "207": 57, "208": 57, "209": 57, "210": 57, "211": 58, "212": 58, "213": 58, "214": 58, "215": 58, "216": 59, "217": 59, "218": 60, "219": 60, "220": 60, "221": 60, "222": 60, "223": 61, "224": 61, "225": 62, "226": 62, "227": 62, "228": 62, "229": 62, "230": 63, "231": 63, "232": 63, "233": 63, "234": 64, "235": 64, "236": 64, "237": 64, "238": 65, "239": 65, "240": 65, "241": 65, "242": 65, "243": 66, "244": 66, "245": 66, "246": 67, "247": 67, "248": 67, "249": 68, "250": 68, "251": 69, "252": 69, "253": 69, "254": 69, "255": 69, "256": 70, "257": 70, "258": 70, "259": 70, "260": 71, "261": 71, "262": 71, "263": 71, "264": 72, "265": 72, "266": 72, "267": 72, "268": 72, "269": 72, "270": 72, "271": 73, "272": 73, "273": 73, "274": 73, "275": 73, "276": 73, "277": 74, "278": 74, "279": 75, "280": 75, "281": 75, "282": 75, "283": 75, "284": 77, "285": 77, "286": 77, "287": 77, "288": 77, "289": 77, "290": 78};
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
const CRUCIFIX = 'has:crucifix|has:silver crucifix';

/* the wood and the garden */
def(1, ch('The gate in the wall, with the taloned figure in its lattice.', ['Open the gate', 69], ['Climb over the gate', 95], ['Walk along the wall for another way in', 277]));
def(69, fight([['Gatekeeper', 12]], [[2, 5, yu(3)], [6, 12, fo(3)]], {flee:{to:112, label:'FLEE past it into the garden'}, win:190}));
def(95, roll('Where does the iron monster throw you?', 1, [[1, 2, DEATH('Dashed against a tree, you are killed.')], [3, 6, 112]]));
def(277, to(190));
def(112, to(190));
def(190, ch('An Elf with a bow among the trees.', ['Greet him', 9], ['Draw your sword and attack', 153]));
def(9, to(153));
def(153, fight([['Elf', 9]], [[2, 6, yu(2)], [7, 12, fo(3)]], {flee:{to:37}, win:231}));
def(37, to(80));
def(231, to(80));
def(80, ch('The dark house and the pond with its statue.', ['Examine the pond', 99], ['Try the door of the house', 129]));
def(99, ch('Coins in the murky pond.', ['Throw some coins in', [{t:'num', q:'How many Gold Pieces do you throw in?', k:'thrown', min:1, max:'gold', btn:'Throw them'}, fn('throwCoins'), to(86)], 'gold>=1'], ['Reach in for the coins', 3], ['Ignore the pond and try the door', 129]));
def(86, iff(c => (c.sf || {}).thrown >= 3, [to(168)], [to(61)]));
def(3, gold(8, 'coins from the pond'), to(129));
def(61, to(129));
def(168, to(129));
/* the house */
def(129, ch('The great hall.', ['Go up the stairs', 154], ['The room beyond the double doors', 15], ['Along the passage', 36]));
def(154, ch('A bedroom with a four-poster bed.', ['Lie down and sleep', 10], ['Go down and try the double doors', 15]));
def(10, DEATH('You have fallen prey to a Vampire.'));
def(15, item('lantern'), ch('The library, and a chair of carved ivory by the desk.', ['Take down some books', 178], ['Out to the stairs', 252], ['Out to the passage', 36]));
def(178, ch('A strange encyclopedia.', ['Study it at the desk', 79], ['Out to the stairs', 252], ['Out to the passage', 36]));
def(79, roll('Can you wrench free of the chair of bones? 4 or more', 1, [[1, 3, 10], [4, 6, 51]]));
def(51, ch('The hall, by lantern light.', ['Up the stairs', 252], ['Down the passage', 36]));
def(252, ch('The dusty upstairs rooms.', ['Lie down to sleep', 10], ['Go down to the passage', 36]));
def(36, ch('The splintered red-wood passage.', ['Open the narrow door', 56], ['Try the door with the crucifix', 29], ['Turn the corner', 105]));
def(56, ch('A cluttered closet.', ['Examine the junk', 198], ['Open the door with the crucifix', 29], ['Turn the corner', 105]));
def(198, fight([['Skeleton', 6]], [[2, 4, yu(3)], [5, 12, fo(3)]], {flee:{to:45}, win:40}));
def(45, to(104));
def(40, ch('A golden helmet on the shelf.', ['Take it', [item('golden helmet'), to(53)]], ['Leave it and return to the passage', 104]));
def(53, to(104));
def(104, ch('The bend in the passage.', ['Press on', 105], ['Try the door with the crucifix', 29]));
def(29, ch('A monk working on a lantern.', ['Threaten him with your sword', 89], ['Greet him as a friend', 215]));
def(89, to(215));
def(215, vig(3, 'hot broth and herb tea'), ch('Father Harkas can give you one thing.', ['The small crucifix', [item('crucifix'), item('lantern'), to(105)]], ['The Potion of Iron Will', [item('Potion of Iron Will'), item('lantern'), to(105)]]));
def(105, has('lantern', [to(82)], [note('You have no light: back to the door with the crucifix.'), to(29)]));
def(82, ch('The wine cellar.', ['Open the barred door', 78], ['First sample the wine', 30]));
def(30, vig(-1, 'potent wine'), stat('psi', -2, 'potent wine'), to(78));
def(78, ch('A door on the right, an opening further on.', ['Open the door', 148], ['Go on', 219]));
/* the Witch */
const WITCH148 = () => ch('The Witch orders you out of her chamber.', ['Leave', 219], ['Refuse', 163]);
def(148, ch('Two solid silver candlesticks on the mantelpiece.', ['Take them', [item('silver candlestick', 'silver candlestick'), WITCH148()]], ['Leave them', [WITCH148()]]));
def(163, ch('The Witch\u2019s smoke-monster takes shape.', ['Run for the door', 114], ['Stand and fight it', 65], ['Try something else', 201]));
def(114, vig(-3, 'the monster at your back'), to(219));
def(201, ch('A way to avoid the fight?', ['Grab manuscripts from her desk', 141], ['Seize the bellows', 233], ['Offer to leave if she calls it off', 268]));
def(141, to(65));
def(268, to(65));
def(65, fight([['Miasmoid', 15]], [[2, 6, yu(4)], [7, 12, fo(3)]], {win:93}));
def(93, to(171));
def(233, to(171));
def(171, ch('Bread and meat on the Witch\u2019s desk.', ['Eat', 254], ['Do not eat', 156]));
def(254, vig(3, 'a wholesome meal'), to(156));
def(156, ch('The Witch\u2019s room.', ['Search the room', 278], ['Leave', 219]));
def(278, ch('Starlight up the chimney.', ['Climb up the chimney', 192], ['Leave the room', 219]));
def(192, agi('A loose brick under your foot', 74, 21));
def(74, ch('A copper ring in the gap in the chimney.', ['Take the Moebius Ring and climb on', [item('Moebius Ring'), to(49)]], ['Take the ring and climb down', [item('Moebius Ring'), to(219)]], ['Leave it and climb on', 49], ['Leave it and climb down', 219]));
def(21, stat('agi', -1, 'a sprained ankle'), to(219));
def(49, ch('The top of the chimney, in the wood.', ['Find your way out of the wood', 103], ['Climb back down into the crypt', 181]));
def(103, ch('Mushrooms of Wistren Wood.', ['Eat one', 234], ['Press on', 140]));
def(234, psi('Which mushroom?', 14, 220));
def(14, vig(3, 'a beneficial fungus'), stat('psi', 1, 'a beneficial fungus'), to(181));
def(220, ch('A powdery yellow mushroom.', ['Eat it', 41], ['Throw it down and go on', 140]));
def(41, DEATH('The poison mushroom kills you.'));
def(140, iff(CRUCIFIX, [to(245)], [to(127)]));
def(245, to(181));
def(127, has('Moebius Ring', [to(269)], [to(214)]));
def(214, DEATH('The wolves tear you down.'));
def(269, to(202));
def(202, drop('Moebius Ring'), fight([['Barbarian', 12]], [[2, 5, yu(3)], [6, 12, fo(3)]], {flee:{to:186, label:'FLEE through the door to the passage'}, win:229}));
def(181, agi('Climbing down the slippery chimney', 68, 21));
def(68, to(219));
/* the corridors */
def(219, ch('The archway on the left, and a large room ahead.', ['Through the archway', 276], ['On to the large room', 210]));
def(276, ch('The evil chapel.', ['Drink from the chalice', 57], ['Search the altar', 54], ['Snuff out the black candles', 97], ['Hurry on to the end of the corridor', 210]));
def(57, vig(-3, 'it was blood'), to(210));
def(54, roll('Searching the altar', 1, [[1, 3, 77], [4, 6, 185]]));
def(77, to(210));
def(185, ch('A marble bone in a hidden panel.', ['Take it', [item('marble bone'), to(210)]], ['Leave it', 210]));
def(97, roll('The blue smoke from the wick', 1, [[1, 2, 244], [3, 6, 48]]));
def(244, ch('An acrid taste in your mouth.', ['Examine the altar more closely', 7], ['Leave for the end of the corridor', 35]));
def(7, iff(CRUCIFIX, [to(217)], [to(113)]));
def(35, iff(CRUCIFIX, [to(217)], [to(113)]));
def(217, vig(2, 'a deep and restful sleep'), to(210));
def(113, {t:'vig', n:-7, min1:true, why:'two puncture marks on your throat'}, to(210));
def(48, ch('The candle is out.', ['Examine the altar', 54], ['Go to the room at the far end', 210]));
def(210, ch('The portrait gallery and the dead knight\u2019s blue sword.', ['Take the sword', 75], ['Through the double doors', 251]));
def(75, item('blue sword'), note('You may choose which sword to fight with on your Character Sheet; the other is your spare.'), to(251));
def(251, vig(-2, 'an arrow from the painting'), ch('The archer in the painting.', ['Duck behind the table', 253], ['Charge the painting with your sword', 142], ['Hurl your lantern at it', 197], ['Splash wine across it', 131]));
def(253, ch('Behind the table.', ['Run up the steps to the left-hand door', 34], ['Run up the steps to the right-hand door', 237], ['Throw a goblet of wine at the painting', 131]));
def(131, roll('He shoots with blurred aim', 1, [[1, 2, [vig(-2, 'an arrow'), fn('lr')]], [3, 6, [fn('lr')]]]));
def(142, vig(-2, 'another arrow'), fn('breakSword'), ch('Your sword breaks on the wall behind the canvas.', ['Smash your lantern against the painting', 197], ['FLEE up the steps', 83]));
def(83, vig(-2, 'a parting shot'), fn('lr'));
def(197, iff('lanterns>=2', [to(170)], [to(108)]));
def(170, drop('lantern'), fn('lr'));
def(108, DEATH('Lord Tenebron finds you in the dark.'));
def(34, to(186));
def(237, fight([['Barbarian', 12]], [[2, 5, yu(3)], [6, 12, fo(3)]], {flee:{to:186, label:'FLEE through the far door to the passage'}, win:229}));
def(229, gold(10, 'the Barbarian\u2019s gold'), {t:'take', q:'Up to four of the Barbarian\u2019s things', max:4, o:['battleaxe', 'stone jars of yak\u2019s milk', 'moldy cheese', 'crust of black bread', 'cloves of garlic', 'jar of black pepper', 'leg of mutton'], done:'Go on'}, to(186));
def(186, ch('The corridor with empty torch brackets.', ['Left, to the door with the golden hand', 130], ['Right, along the corridor', 242]));
def(130, ch('An old man at a chessboard.', ['Accept his challenge', 70], ['Try the other branch of the corridor', 242]));
def(70, fight([['The Black Queen', 12]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:42, lose:63}));
def(42, stat('psi', 1, 'beating the old man'), full('the battlefield fades'), ch('Take one of the white amulets.', ['The White Bishop', 67], ['The White Rook', 243], ['The White Knight', 128]));
def(67, item('White Bishop amulet'), normal('psi', 1), to(242));
def(243, item('White Rook amulet'), normal('vig', 3), to(242));
def(128, item('White Knight amulet'), normal('agi', 1), to(242));
def(63, {t:'vig', set:15, why:'you find your VIGOR restored'}, fn('psi63'), to(242));
def(242, ch('The vaulted room with the suit of armor.', ['Take the armor\u2019s sword in place of your damaged one', 76, 'has:broken sword'], ['Cross the room and leave by the far door', 120]));
def(76, fn('replaceSword'), to(120));
def(120, ch('The coil of black rope on the chest.', ['Examine the chest', 11], ['Leave by the door to your right', 38], ['Leave by the door opposite', 255]));
def(11, vig(-2, 'the black rope at your throat'), ch('The rope is strangling you!', ['Run for the door', 96], ['Try to cut the rope', 117], ['Open the chest', 16]));
def(96, DEATH('Strangled by the black rope.'));
def(117, roll('Cutting the rope with your sword', 1, [[1, 2, 43], [3, 6, 119]]));
def(43, DEATH('Your sword slips and you die.'));
def(16, ch('A bottle of azure liquid and a sealed scroll.', ['Read the scroll', 248], ['Drink the liquid', 159]));
def(159, DEATH('The rope crushes your windpipe.'));
def(248, item('scroll reading Nesool'), ch('The rope drops away.', ['Drink the liquid', 179], ['Leave by the oak door', [item('bottle of azure liquid'), to(255)]], ['Leave by the smaller door', [item('bottle of azure liquid'), to(38)]]));
def(119, ch('The rope lies severed.', ['Open the chest now', 98], ['Leave by the oak door', 255], ['Leave by the smaller door', 38]));
def(98, ch('A scroll and a bottle of azure liquid.', ['Drink the liquid now', [item('scroll reading Nesool'), to(179)]], ['Keep both and leave by the oak door', [item('scroll reading Nesool', 'bottle of azure liquid'), to(255)]], ['Keep both and leave by the door to your right', [item('scroll reading Nesool', 'bottle of azure liquid'), to(38)]]));
def(179, full('the azure liquid'), ch('Fully restored.', ['Leave by the oak door', 255], ['Try the smaller door', 38]));
def(38, ch('Strange music beyond the door.', ['Try the other door instead', 255], ['Open it', 164], ['First take an item from your backpack', 137]));
def(137, ch('Something from your backpack?', ['The marble bone', 166, 'has:marble bone'], ['The Potion of Iron Will', 279, 'has:Potion of Iron Will'], ['The moldy cheese', 183, 'has:moldy cheese'], ['None of these: open the door', 164]));
def(166, to(164));
def(164, DEATH('Entranced by the skeleton quartet, you listen until you die.'));
def(279, drop('Potion of Iron Will'), to(33));
def(183, ch('The moldy cheese.', ['Eat it', 6], ['Plug your ears with it', 110]));
def(6, drop('moldy cheese'), to(164));
def(110, drop('moldy cheese'), ch('The skeleton quartet and the knight in plate armor.', ['Talk to the knight', 239], ['Step up on to the podium', 195], ['Leave by the far doors', 287]));
def(239, gold(7, 'from the knight\u2019s remains'), ch('The knight is only dust.', ['Leave by the far doors', 287], ['Look at the musicians', 195]));
def(195, ch('A golden flute on the podium.', ['Take the flute and reach for a light-crystal', [item('golden flute'), to(88)]], ['Take the flute and leave', [item('golden flute'), to(287)]], ['Reach for a light-crystal', 88], ['Leave', 287]));
def(88, to(287));
def(287, to(33));
def(33, ch('A rumbling from a curtained alcove.', ['Investigate', 60], ['Leave the room', 124]));
def(60, ch('A Hobgoblin snores over his beer.', ['Creep up on him', 262], ['Explore the tunnel', 124]));
def(262, roll('Creeping up on the Hobgoblin', 1, [[1, 3, 174], [4, 6, 194]]));
def(174, ch('The Hobgoblin fades into invisibility!', ['Swipe where you last saw him', 160], ['Find something in your backpack', 144]));
def(144, ch('Something against his invisibility?', ['The golden flute', 249, 'has:golden flute'], ['The jar of black pepper', 226, 'has:jar of black pepper'], ['Fight him', 160], ['FLEE', 213, '!f:cursed']));
def(160, fight([['Hobgoblin', 12]], [[2, 7, yu(3)], [8, 12, fo(3)]], {flee:{to:213, how:'free', label:'FLEE (one die for his parting swipe)'}, win:123}));
def(249, vig(-3, 'the invisible Hobgoblin'), fight([['Hobgoblin', 12]], [[2, 7, yu(3)], [8, 12, fo(3)]], {flee:{to:213, how:'free', label:'FLEE (one die for his parting swipe)'}, win:46}));
def(226, drop('jar of black pepper'), fight([['Hobgoblin', 12]], [[2, 6, yu(3)], [7, 12, fo(3)]], {flee:{to:124, label:'FLEE down the tunnel'}, win:19}));
def(213, roll('His unseen parting swipe: 1 to 3 and you dodge it', 1, [[1, 3, 124], [4, 6, [vig(-3, 'the invisible Hobgoblin'), to(124)]]]));
def(19, ch('The Hobgoblin tries to speak as he dies.', ['Bend down to hear him', 72], ['Finish him off and go on', 124]));
def(72, to(124));
def(46, drop('golden flute'), to(124));
def(123, to(124));
def(194, psi('The Hobgoblin\u2019s dying curse', 274, 288));
def(274, to(124));
def(288, flag('cursed'), note('The curse: from now on you may never FLEE from a fight.'), to(124));
def(124, to(44));
def(44, ch('A low portal in the right-hand wall.', ['Open it', 100], ['Continue along the tunnel', 223]));
def(100, ch('The tomb of the paladin Ganelon.', ['Open the sarcophagus', 165], ['Leave and continue along the tunnel', 223]));
def(165, ch('Ganelon\u2019s sword and his shroud.', ['Take the sword', 282], ['Take the shroud', 258], ['Leave the tomb', 223]));
def(282, item('Ganelon\u2019s sword'), note('Fighting with Ganelon\u2019s sword takes 1 off your combat rolls (choose your sword on the Character Sheet).'), ch('Ganelon\u2019s sword.', ['Take the shroud too', 258], ['Go back to the tunnel', 223]));
def(258, ch('You are sinking into the floor!', ['Take off the shroud', 187], ['Run back to the tunnel', 138], ['Stand where you are', 150]));
def(187, DEATH('You solidify within the stone floor.'));
def(138, DEATH('You sink forever into the rock.'));
def(150, ch('The chamber beneath the tomb, and Ganelon\u2019s shield.', ['Take the shield', [item('Unicorn shield'), to(223)]], ['Leave it', 223]));
def(223, ch('The green pool and its stepping-stones.', ['Wade in', 247], ['Use the stepping-stones', 196]));
def(247, DEATH('The Zombies drag you down into the pool.'));
def(196, has('Unicorn shield', [to(121)], [to(84)]));
def(121, drop('Unicorn shield'), to(180));
def(84, agi('Leaping across the stepping-stones', 230, 272));
def(230, to(180));
def(272, DEATH('You fall among the Zombies.'));
def(180, ch('Three identical doors.', ['The right-hand door', 149], ['The middle door', 182], ['The left-hand door', 259]));
def(149, ch('Locked, and you have no key.', ['The middle door', 182], ['The left-hand door', 260]));
def(259, has('copper key', [to(200)], [ch('Locked, and you have no copper key.', ['The right-hand door', 173], ['The middle door', 182])]));
def(260, has('copper key', [to(200)], [to(182)]));
def(173, to(182));
def(227, to(182));
def(200, ch('The Witch at her cauldron.', ['Tiptoe in behind her', 203], ['Close the door and try another', 227]));
def(203, agi('Creeping up on the Witch', 289, 188));
def(188, psi('The demon-spirit\u2019s attack on your mind', 39, 12));
def(12, DEATH('The demon-spirit destroys you.'));
def(39, to(66));
def(66, fight([['Witch', 6]], [[2, 4, yu(3)], [5, 12, fo(3)]], {flee:{to:94, how:'free', label:'FLEE back out of the door'}, win:115}));
def(94, DEATH('The Witch drops you into Hell.'));
def(115, item('silver key'), ch('Three unlabeled bottles.', ['Risk a drink', 209], ['Leave and try another door', 238]));
def(289, item('silver key'), ch('Three unlabeled bottles.', ['Leave the room', 238], ['Risk a drink', 209]));
def(209, ch('Which potion?', ['The red potion', 224], ['The blue potion', 158], ['The green potion', 284]));
def(224, DEATH('Plague takes you.'));
def(158, full('the blue potion'), ch('One more potion?', ['The red potion', 224], ['The green potion', 212], ['Leave the room', 238]));
def(212, restore('psi', 'the green potion'), restore('agi', 'the green potion'), ch('One potion left.', ['Try it', 224], ['Leave', 238]));
def(284, restore('psi', 'the green potion'), restore('agi', 'the green potion'), ch('Another potion?', ['The blue potion', 125], ['The red potion', 224], ['Leave the room', 238]));
def(125, full('the blue potion'), ch('One potion left.', ['Try it', 224], ['Leave', 238]));
def(238, ch('Outside the Witch\u2019s room.', ['The middle door', 182], ['The right-hand door', 101]));
def(101, ch('The five gems on the ivory table.', ['Leave by the other door', 264], ['Take a gem', 240]));
def(240, ch('Which gem first?', ['The topaz', 175], ['The ruby', 275], ['The jacinth', 205], ['The emerald', 145], ['The sapphire', 85]));
def(175, item('topaz (worth 8 Gold Pieces)'), ch('The topaz is yours.', ['Leave the room', 264], ['The ruby', 275], ['The jacinth', 205], ['The emerald', 145], ['The sapphire', 85]));
def(275, stat('psi', -2, 'the cursed ruby'), ch('You drop the ruby.', ['Leave the room', 264], ['The topaz', 175], ['The jacinth', 205], ['The emerald', 145], ['The sapphire', 85]));
def(205, roll('The burning jacinth', 1, [], {hurt:true, why:'the jacinth'}), ch('You throw the jacinth down.', ['Leave the room', 264], ['The topaz', 175], ['The ruby', 275], ['The emerald', 145], ['The sapphire', 85]));
def(145, stat('agi', -2, 'the cursed emerald'), ch('You drop the emerald.', ['The topaz', 175], ['The ruby', 275], ['The jacinth', 205], ['The sapphire', 85], ['Leave the room', 264]));
def(85, fn('sapphire'), ch('Two portals in the blue haze.', ['The light blue portal', 109], ['The deep blue portal', 250]));
def(109, DEATH('The Hellhound finds you in the dark.'));
def(250, to(190));
def(264, ch('The spinning wheel in the storeroom.', ['Take a closer look at it', 5], ['Carry on to the door', 32]));
def(5, ch('The wheel turns freely.', ['Spin it clockwise', 59], ['Spin it anticlockwise', 265], ['Leave it and go through the door', 32]));
def(59, to(286));
def(286, to(161));
def(161, ch('The wheel has stopped.', ['Spin it anticlockwise', 265], ['Leave the room', 32]));
def(265, to(241));
def(241, to(87));
def(87, ch('Back in the storeroom.', ['Spin it the other way', 59], ['Leave it and carry on', 32]));
def(32, to(193));
def(52, to(193));
def(189, to(193));
/* the bats */
def(182, ch('Bats swoop down from the cavern roof!', ['Take an item from your backpack', 206], ['Fight your way through to the tunnel', 135]));
def(206, ch('Something against the bats?', ['A clove of garlic', 176, 'has:cloves of garlic'], ['The golden flute', 122, 'has:golden flute'], ['The silver bat amulet', 25, 'has:silver bat amulet'], ['None of these: fight your way out', 135]));
def(176, DEATH('The bats feast on you.'));
def(25, DEATH('The bats feast on you.'));
def(122, to(52));
def(135, roll('How many times are you bitten?', 2, [], {hurt:true, why:'bat bites'}), to(52));
def(193, ch('Two doors: copper and jade, pewter and moonstone.', ['The copper-handled door', 132], ['The pewter-handled door', 263]));
def(263, ch('A golden cobra idol on a moonstone dais.', ['Inspect it more closely', 216], ['Close this door and try the copper one', 132]));
def(216, ch('The idol\u2019s ruby eyes.', ['Drink the Potion of Iron Will', [drop('Potion of Iron Will'), to(207)], 'has:Potion of Iron Will'], ['Resist without it', 116]));
def(207, to(64));
def(116, psi('Resisting the idol\u2019s gaze', 64, 10));
def(64, ch('The cobra idol.', ['Take the idol', [item('cobra idol (worth 120 Gold Pieces)'), to(132)]], ['Leave it', 132]));
def(132, ch('A wooden chest in the middle of the floor.', ['Open the chest', 17], ['Leave by the door opposite', 26]));
def(17, has('golden helmet', [to(177)], [to(152)]));
def(177, to(92));
def(152, ch('More gems than you can carry.', ['Sort out the most precious', 169], ['Leave them and go through the door', 24]));
def(169, DEATH('The room fills with poison gas.'));
def(26, has('golden helmet', [to(92)], [to(24)]));
def(24, ch('Knights riding beyond the windows.', ['Watch to see what happens', 151], ['Leave through the double doors', 50]));
def(92, ch('The scene beyond the windows.', ['Wait at the window', 151], ['Leave through the double doors', 50]));
def(151, to(90));
def(90, fight([['Giant Spider', 12]], [[2, 5, yu(3)], [6, 12, fo(3)]], {win:118}));
def(118, gold(12, 'the spider\u2019s hoard'), item('silver crucifix'), to(50));
/* the Hellhound */
def(50, ch('A Hellhound on a chain!', ['Draw your sword and fight it', 134], ['Take an item from your backpack', 27]));
def(27, ch('Something for the Hellhound?', ['The marble bone', 106, 'has:marble bone'], ['A crucifix', 23, CRUCIFIX], ['A clove of garlic', 155, 'has:cloves of garlic'], ['None of these: fight it', 134]));
def(106, drop('marble bone'), to(283));
def(23, to(283));
def(155, iff('has:topaz (worth 8 Gold Pieces)', [note('The topaz protects you from the flames.')], [vig(-5, 'the Hellhound\u2019s flame')]), to(283));
def(134, fight([['Hellhound', 9]], [[2, 4, {go:'267'}], [5, 6, yu(3)], [7, 12, fo(3)]], {carry:'hound', flee:{to:283, how:'free', after:3, label:'FLEE into the passage, unhurt'}, win:167}));
def(267, fn('flame'), fight([['Hellhound', 9]], [[2, 4, {you:5, unless:'has:topaz (worth 8 Gold Pieces)', what:'it breathes flame'}], [5, 6, yu(3)], [7, 12, fo(3)]], {from:'hound', flee:{to:283, how:'free', after:3, label:'FLEE into the passage, unhurt'}, win:167}));
def(167, to(283));
/* Lord Tenebron */
def(283, ch('The tall man in the velvet jacket commands you to sit with him.', ['Do as he tells you', 133], ['Charge at him with your sword', 184], ['Take an item from your backpack', 91]));
def(133, DEATH('Hypnotized, you become his bodyguard.'));
def(184, DEATH('Held by his stare, you cannot strike.'));
def(91, ch('Something against Lord Tenebron?', ['A crucifix', 228, CRUCIFIX], ['A Potion of Iron Will', [drop('Potion of Iron Will'), to(62)], 'has:Potion of Iron Will'], ['The cobra idol', 218, 'has:cobra idol (worth 120 Gold Pieces)'], ['None of these: your sword', 184]));
def(218, DEATH('The idol\u2019s venom kills you.'));
def(228, flag('crossFlee'), note('With the crucifix you may FLEE without a blow at your back.'), to(8));
def(62, to(8));
def(8, has('cloves of garlic', [to(13)], [to(22)]));
def(13, fight([['Lord Tenebron', 18]], [[2, 6, yu(4)], [7, 12, fo(3)]], {flee:{to:199, label:'FLEE through the other door'}, win:111}));
def(22, fight([['Lord Tenebron', 18]], [[2, 7, yu(4)], [8, 12, fo(3)]], {flee:{to:199, label:'FLEE through the other door'}, win:111}));
def(111, iff('wield:blue sword', [to(266)], [to(232)]));
def(266, to(290));
def(232, vig(-4, 'Tenebron\u2019s talons'), to(199));
def(199, to(290));
def(290, end('win', 'Lord Tenebron is no more, and his treasure is yours. You win!'));
/* the crypt below the dining hall */
def(126, ch('A small hole in the wall on the landing.', ['Ignore it and go down the steps', 18], ['Reach into the hole', 204]));
def(225, ch('A small hole in the wall on the landing.', ['Ignore it and go down the steps', 18], ['Reach into the hole', 204]));
def(204, has('golden wristband (worth 80 Gold Pieces)', [to(261)], [to(273)]));
def(261, item('copper key'), to(18));
def(273, DEATH('The poisoned spike kills you.'));
def(18, to(44));
/* the room of the Wight */
def(255, ch('Something moves under the creaking floorboards.', ['Climb into the hole in the far wall', 4], ['Prise up the floorboards', 58], ['Wait and listen', 31]));
def(31, ch('A gaunt arm breaks through the floor.', ['Hack at the arm with your sword', 147], ['Dive into the shaft and scramble away', 4]));
def(147, iff('wield:blue sword', [to(221)], [to(102)]));
def(221, to(20));
def(102, fn('breakSword'), to(20));
def(20, has('silver candlestick', [to(73)], [to(47)]));
def(58, ch('A Wight rises from the floor!', ['FLEE', 47, '!f:cursed'], ['Fight it with your sword', 280], ['Use one of your items', 235]));
def(235, ch('Something against the Wight?', ['A clove of garlic', 143, 'has:cloves of garlic'], ['A silver candlestick', 73, 'has:silver candlestick'], ['The Moebius Ring', 256, 'has:Moebius Ring'], ['None of these: your sword', 280]));
def(143, DEATH('Garlic is no use against a Wight.'));
def(280, iff('wield:blue sword', [to(208)], [to(162)]));
def(208, to(172));
def(162, fn('breakSword'), to(172));
def(172, vig(-3, 'the Wight'), has('silver candlestick', [to(73)], [to(47)]));
def(73, fight([['Wight', 9]], [[2, 6, yu(3)], [7, 12, fo(3)]], {weapon:'the silver candlestick', flee:{to:47, how:'free', label:'FLEE (the Wight strikes you anyway)'}, win:28}));
def(47, vig(-3, 'the Wight\u2019s touch'), psi('The Wight\u2019s chill', 270, 191));
def(191, DEATH('The Wight consumes your vitality.'));
def(270, to(4));
def(28, ch('The golden band on the Wight\u2019s wrist.', ['Take it', 55], ['Leave through the hole in the wall', 4]));
def(55, item('golden wristband (worth 80 Gold Pieces)'), to(4));
def(256, to(146));
def(146, drop('Moebius Ring'), ch('Two doors, copper and pewter handled.', ['The copper-handled door', 132], ['The pewter-handled door', 263]));
/* the oil-lamp and the bowmen */
def(4, ch('An oil-lamp hanging in the corridor.', ['Take the oil-lamp', [item('oil-lamp'), to(81)]], ['Leave it and go left', 2], ['Leave it and go right', 107]));
def(81, ch('By the light of the oil-lamp.', ['Go left', 246], ['Go right, towards the door', 281]));
def(246, drop('oil-lamp'), to(285));
def(281, psi('A feeling that someone is watching you', 271, 71));
def(271, to(225));
def(71, vig(-2, 'an arrow in your back'), to(225));
def(107, vig(-2, 'an arrow in your leg'), roll('Reaching the door', 1, [[1, 2, 236], [3, 6, 211]]));
def(236, vig(-4, 'two more arrows'), to(126));
def(211, to(126));
def(2, agi('The two archers shoot', 139, 222));
def(139, fight([['First Bowman', 9], ['Second Bowman', 9]], [[2, 3, yu(6)], [4, 7, yu(3)], [8, 12, fo(3)]], {winAt:'one', carry:'bow', flee:{to:157}, win:257}));
def(222, vig(-2, 'an arrow in your shoulder'), fight([['First Bowman', 9], ['Second Bowman', 9]], [[2, 3, yu(6)], [4, 7, yu(3)], [8, 12, fo(3)]], {winAt:'one', carry:'bow', flee:{to:157}, win:257}));
def(157, DEATH('An arrow through the heart.'));
def(257, fn('lastBowman'), fight([['Bowman', 9]], [[2, 4, yu(3)], [5, 12, fo(3)]], {flee:{to:157}, win:136}));
def(136, ch('A silver bat amulet on one of the bowmen.', ['Take it', [item('silver bat amulet'), to(285)]], ['Leave it', 285]));
def(285, agi('The ceiling caves in!', [vig(-3, 'falling rocks'), to(189)], DEATH('Buried under the rubble.')));

const FN = {
  throwCoins(c, st, H){ const n = H.num(c.sf.thrown); c.gold = Math.max(0, H.num(c.gold) - n); H.say(c, `You throw ${n} Gold Pieces into the pond (${c.gold} left).`); },
  /* after the archer in the painting: up the steps to one of the doors */
  lr(c){ return [ch('Up the steps.', ['The left-hand door', 34], ['The right-hand door', 237])]; },
  breakSword(c, st, H){ const w = H.wield(c); const i = c.inv.findIndex(x => x === w); if(i >= 0){ c.inv[i] = 'broken sword'; c.wield = 'broken sword'; }
    H.say(c, 'Your sword shatters: 2 off your combat rolls until you replace it.'); if(c.inv.filter(H.isSword).length > 1) H.say(c, 'You have a spare sword: choose it on your Character Sheet.'); },
  replaceSword(c, st, H){ const i = c.inv.indexOf('broken sword'); if(i >= 0) c.inv[i] = 'knight\u2019s sword'; c.wield = 'knight\u2019s sword'; H.say(c, 'You take the sword from the armor\u2019s glove.'); },
  psi63(c, st, H){ if((c.sf.rul || {}).r63 === 'b'){ c.psiN = Math.max(0, H.num(c.psiN) - 1); H.say(c, `Your normal PSI falls to ${c.psiN}.`); } H.chg(c, 'psi', -1, {why:'the Black Queen\u2019s victory'}); },
  sapphire(c, st, H){ const I = (c.sf.rul || {}).r85 === 'b' ? {vig:c.vigN, agi:c.agiN, psi:c.psiN} : (c.init || {vig:c.vigN, agi:c.agiN, psi:c.psiN});
    c.inv = window.BOOKS.gd1.kit.slice(); c.gold = window.BOOKS.gd1.gold; c.wield = 'sword'; c.vig = I.vig; c.agi = I.agi; c.psi = I.psi;
    if((c.sf.rul || {}).r85 !== 'b'){ c.vigN = I.vig; c.agiN = I.agi; c.psiN = I.psi; }
    H.say(c, `Back to what you started with: a sword, armor, a backpack and 10 Gold Pieces; VIGOR ${c.vig}, AGILITY ${c.agi}, PSI ${c.psi}.`); },
  flame(c, st, H){ if(H.has(c, 'topaz (worth 8 Gold Pieces)')) H.say(c, 'The flame washes over you: the topaz protects you.'); else H.chg(c, 'vig', -5, {why:'the Hellhound\u2019s flame'}); if(H.num(c.vig) <= 0) return [die('Burned by the Hellhound.')]; },
  lastBowman(c, st, H){ const b = c.sf.bow; if(!b) return; const v = b.v.find(x => x > 0); const nx = c.g.q[0]; if(nx && nx.t === 'fight' && v){ nx.foes[0].vig = v; nx.foes[0].vig0 = 9; } }
};
const book = {id:'gd:1', sys:'gd', title:'Crypt of the Vampire', series:'Golden Dragon', start:'1', S, fn:FN,
  startLine:'Dusk in Wistren Wood, with the wolves behind you.',
  kit:['sword', 'studded leather armor', 'backpack'], gold:10,
  pregens:[{name:'Lucas Starkiller', vig:28, agi:7, psi:6}, {name:'Sir Bergan the Bold', vig:31, agi:5, psi:6}, {name:'Lady Angela Centuri', vig:26, agi:8, psi:7}, {name:'Li Chun the Black Dragon', vig:27, agi:7, psi:8}],
  rulings:[
    {k:'rLamp', q:'At 197, does the oil-lamp count as a second lantern?', why:'The book asks if you have more than one lantern; the oil-lamp from the corridor gives light like one.', a:'No: only lanterns count', b:'Yes: the oil-lamp counts'},
    {k:'rCandle', q:'Does a broken or ancient sword\u2019s penalty apply when you fight the Wight with the silver candlestick (73)?', why:'The penalty is for fighting with that sword; at 73 you strike with the candlestick instead.', a:'No: you are not using the sword', b:'Yes: all your combat rolls'},
    {k:'r63', q:'When the Black Queen beats you (63), which PSI falls by 1?', why:'The book says your PSI score is reduced by 1, without saying current or normal.', a:'Your current PSI', b:'Your normal PSI too'},
    {k:'r85', q:'The sapphire (85) puts your scores back to their initial values: which ones?', why:'An amulet may have raised your normal scores since you began.', a:'The scores you rolled at the start', b:'Your normal scores as they are now'}],
  test(c, t){ return undefined; },
  pdfPage(sec, np){ const n = PG[String(sec)] || 7; return Math.min(np || 999, n); }
};
window.BOOKS.gd1 = book;
})();
