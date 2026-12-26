/* Dave Morris and Jamie Thomson, Castle of Lost Souls (Golden Dragon 6, 1985). Sections 1 to 309. Game mechanics only: no text from the book
   is reproduced here; read each section in your copy. Step types are run by gdg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const PG={"1": 9, "2": 9, "3": 10, "4": 10, "5": 10, "6": 10, "7": 10, "8": 10, "9": 11, "10": 11, "11": 11, "12": 11, "13": 12, "14": 12, "15": 12, "16": 12, "17": 13, "18": 13, "19": 13, "20": 13, "21": 13, "22": 13, "23": 14, "24": 14, "25": 15, "26": 15, "27": 15, "28": 15, "29": 16, "30": 16, "31": 16, "32": 16, "33": 16, "34": 16, "35": 17, "36": 17, "37": 18, "38": 18, "39": 18, "40": 18, "41": 18, "42": 18, "43": 19, "44": 19, "45": 19, "46": 19, "47": 19, "48": 20, "49": 20, "50": 20, "51": 21, "52": 21, "53": 21, "54": 21, "55": 21, "56": 22, "57": 22, "58": 22, "59": 22, "60": 22, "61": 23, "62": 24, "63": 24, "64": 24, "65": 24, "66": 25, "67": 25, "68": 25, "69": 25, "70": 25, "71": 26, "72": 26, "73": 26, "74": 27, "75": 27, "76": 27, "77": 27, "78": 27, "79": 27, "80": 28, "81": 28, "82": 28, "83": 28, "84": 28, "85": 29, "86": 29, "87": 30, "88": 30, "89": 30, "90": 30, "91": 30, "92": 31, "93": 31, "94": 31, "95": 31, "96": 31, "97": 32, "98": 32, "99": 32, "100": 33, "101": 33, "102": 33, "103": 33, "104": 33, "105": 33, "106": 34, "107": 34, "108": 35, "109": 35, "110": 35, "111": 35, "112": 35, "113": 36, "114": 37, "115": 37, "116": 37, "117": 37, "118": 37, "119": 37, "120": 38, "121": 38, "122": 39, "123": 39, "124": 39, "125": 39, "126": 40, "127": 40, "128": 40, "129": 40, "130": 40, "131": 40, "132": 41, "133": 41, "134": 42, "135": 42, "136": 42, "137": 42, "138": 42, "139": 42, "140": 42, "141": 42, "142": 43, "143": 43, "144": 44, "145": 44, "146": 44, "147": 44, "148": 45, "149": 45, "150": 45, "151": 45, "152": 46, "153": 46, "154": 46, "155": 47, "156": 47, "157": 47, "158": 48, "159": 48, "160": 48, "161": 48, "162": 48, "163": 49, "164": 49, "165": 49, "166": 49, "167": 49, "168": 50, "169": 50, "170": 50, "171": 51, "172": 51, "173": 51, "174": 51, "175": 52, "176": 52, "177": 52, "178": 52, "179": 52, "180": 53, "181": 54, "182": 54, "183": 54, "184": 54, "185": 55, "186": 55, "187": 55, "188": 55, "189": 55, "190": 56, "191": 56, "192": 56, "193": 57, "194": 57, "195": 57, "196": 57, "197": 57, "198": 57, "199": 57, "200": 58, "201": 58, "202": 58, "203": 58, "204": 58, "205": 59, "206": 59, "207": 59, "208": 60, "209": 60, "210": 60, "211": 60, "212": 60, "213": 60, "214": 60, "215": 61, "216": 61, "217": 61, "218": 62, "219": 62, "220": 62, "221": 62, "222": 62, "223": 62, "224": 63, "225": 63, "226": 63, "227": 63, "228": 64, "229": 65, "230": 65, "231": 65, "232": 65, "233": 66, "234": 66, "235": 66, "236": 66, "237": 67, "238": 67, "239": 67, "240": 68, "241": 68, "242": 68, "243": 68, "244": 68, "245": 68, "246": 69, "247": 69, "248": 69, "249": 69, "250": 69, "251": 70, "252": 70, "253": 70, "254": 70, "255": 71, "256": 71, "257": 71, "258": 71, "259": 71, "260": 72, "261": 72, "262": 72, "263": 72, "264": 72, "265": 73, "266": 73, "267": 73, "268": 73, "269": 74, "270": 74, "271": 74, "272": 75, "273": 75, "274": 75, "275": 75, "276": 75, "277": 75, "278": 76, "279": 76, "280": 77, "281": 77, "282": 77, "283": 78, "284": 78, "285": 78, "286": 78, "287": 79, "288": 79, "289": 80, "290": 80, "291": 80, "292": 81, "293": 81, "294": 81, "295": 81, "296": 82, "297": 82, "298": 82, "299": 82, "300": 82, "301": 83, "302": 83, "303": 84, "304": 84, "305": 84, "306": 84, "307": 84, "308": 85, "309": 85};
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
const TEAR = 'phial of Elvira\u2019s tear', BALL = 'crystal ball', CLOVER = 'four leaf clover', ASHES = 'ashes of a saint', HAIR = 'hair of a nun', FRAG = 'fragment of a chivalrous knight\u2019s armor', BRASS = 'four-leaf-clover horse brass', BOW = 'bow and seven arrows', WRIST = 'Wristband of Lightning', RUG = 'rug';
def(1, ch('The Four Leaf Clover inn: a horse brass shaped like a clover over the bar.', ['Try stealing the horse brass', 190], ['Ask the innkeeper about clover', 227], ['Join the gypsies', 56], ['Join the farm workers at lunch', 246], ['Join the trio of adventurers', 176]));
def(2, ch('A naked sword hanging on a gold thread.', ['Take the sword', 254], ['Step under it and go on', 207]));
def(3, to(274));
def(4, ch('A maze of mirror-walled passages.', ['North', 51], ['South', 64], ['East', 179], ['West', 121]));
def(5, note('One coin shows the unicorn, two the serpent.'), to(147));
def(6, ch('A stone idol down in the valley.', ['Detour to inspect it', 191], ['Carry on along the path', 301]));
def(7, drop(TEAR), to(84));
def(8, ch('You take the bottle from the pool.', ['Remove the stopper now', 216], ['Keep it', [item('stoppered bottle'), to(126)]]));
def(9, to(62));
def(10, has(ASHES, [to(275)], [to(88)]));
def(11, gold(-4), ch('He pockets the four coins.', ['Continue on your way', 6], ['Ask where to get the last two items', 236]));
def(12, ch('Gypsy Gayl and her crystal ball.', ['Ask her to tell your fortune', 52], ['Suggest she reads her own fortune', 162], ['Try to steal her crystal ball', 263], ['Invite her for a drink at the fete', 58]));
def(13, gold(-7), ch('You pay seven Gold Pieces.', ['Pass by and go on', 6], ['Ask where to find the two items you still need', 236]));
def(14, item(BALL), to(208));
def(15, item(FRAG), to(269));
def(16, has(WRIST, [to(112)], [vig(-4, 'the electrical discharge'), to(192)]));
def(17, ch('The door is barred.', ['Knock', 180], ['Try the door in the other wall', 264], ['Carry on to the end of the corridor', 135]));
def(18, ch('Wrapped in the rug.', ['Try to get the mask', 41], ['Leave through the archway', 288]));
def(19, ch('A tarnished crown with rubies.', ['Take it and put it on', 289], ['Leave it: through the archway', 234], ['Leave it: along the passage', 44]));
def(20, roll('One die', 1, [[1, 4, 265], [5, 6, 89]]));
def(21, to(208));
def(22, fight([['Mountain Lion', 15]], [[2, 7, yu(3)], [8, 12, fo(3)]], {flee:{to:24, after:3, label:'FLEE past it'}, win:255}));
def(23, ch('A cloistered hall of black candles.', ['Open the carved double doors', 73], ['Go up the stairs', 103]));
def(24, ch('The fork: the Swamps of Bosh or Dragonbreath Canyon.', ['The left-hand path, as the goblin says', 202], ['The right-hand path', 217]));
def(25, ch('You feel you are making progress.', ['North', 51], ['South', 197], ['East', 43], ['West', 4]));
def(26, vig(-3, 'the Dwarf\u2019s blade'), to(81));
def(27, ch('A corridor lit by oil lamps.', ['The door to your left', 17], ['The door to your right', 264], ['Continue along the corridor', 135]));
def(28, fight([['First Robber', 9], ['Second Robber', 9], ['Third Robber', 9], ['Fourth Robber', 9]], [[2, 3, yu(9)], [4, 5, yu(6)], [6, 7, yu(3)], [8, 12, fo(3)]], {from:'robbers', carry:'robbers', winAt:'one', flee:{to:219, hurt:9}, win:128}));
def(29, to(288));
def(30, fn('stashBack'), to(221));
def(31, psi('The Cobra\u2019s swaying gaze', 248, 165));
def(32, ch('The mask is too cold to carry.', ['Take an item from your backpack', 181], ['Leave the room', 288]));
def(33, fight([['Undine', 9]], [[2, 7, {you:3, hitChk:true}], [8, 12, fo(3)]], {hitCheck:{n:2, k:'psi', q:'The Undine saps your magic: two dice, your PSI or less', failFn:'undine'}, win:8}));
def(34, to(221));
def(35, to(295));
def(36, ch('A gallant knight receives his lady\u2019s favor.', ['Explain your quest and ask his help', 185], ['Steal his helmet when he isn\u2019t looking', 50], ['Resort to low cunning', 261]));
def(37, item(BRASS), to(124));
def(38, to(81));
def(39, item(BRASS), to(273));
def(40, DEATH('The captain\u2019s justice.'));
const SALVE = 'Salve of Healing', TALIS = 'Jasper\u2019s talisman', LANTERN = 'lantern', RINGL = 'Ring of Light', CHARM = 'Luck Charm';
def(41, ch('The ice refreezes as fast as you chip it.', ['Try something else', 125], ['Give up and go through the archway', 288]));
def(42, to(286));
def(43, ch('A crossroads of mirrored passages.', ['North', 51], ['South', 64], ['East', 179], ['West', 121]));
def(44, ch('A curtained gallery: a trapdoor and a door.', ['Open the trapdoor', 96], ['Go through the door at the end', 308]));
def(45, to(46));
def(46, iff('f:leftClover|f:leftTear', [to(204)], [to(282)]));
def(47, item(SALVE, TALIS), flag('salve', 4), note('The Salve of Healing: four applications, each +4 VIGOR after a fight (from your Character Sheet).'), to(205));
def(48, ch('A gilded longsword in an alcove; blue-white flickering at its entrance.', ['Step into the alcove', 16], ['Leave and go on', 192]));
def(49, iff('f:bribe3', [item(FRAG), to(269)], [to(74)]));
def(50, fight([['Chivalrous Knight', 15]], [[2, 6, yu(3)], [7, 12, fo(3)]], {person:true, flee:{to:174, how:'free', label:'Submit to the knight'}, win:15}));
def(51, ch('A crossroads.', ['North', 170], ['South', 107], ['East', 43], ['West', 249]));
def(52, gold(-1), normal('vig', -1), item(BALL), note('You have permanently lost 1 point of normal VIGOR.'), to(208));
def(53, roll('Five dice: your VIGOR or less', 5, [], {k:'v53'}), fn('vig53'));
def(54, fight([['Bruno the Innkeeper', 9], ['Anvil the Wrestler', 15]], [[2, 4, yu(3)], [5, 12, fo(3)]], {from:'inn270', person:true, flee:{to:273}, win:145}));
def(55, to(62));
def(56, gold(-2), ch('The gypsies smile and nod.', ['Ask about a crystal ball', 97], ['Ask about a four leaf clover', 209], ['Ask to meet a fortune teller', 154]));
def(57, to(124));
def(58, item(BALL), to(208));
def(59, fight([['First Robber', 9], ['Second Robber', 9], ['Third Robber', 9], ['Fourth Robber', 9]], [[2, 4, yu(3)], [5, 12, fo(3)]], {from:'robbers', person:true, flee:{to:219}, win:223}));
def(60, ch('Marshons surround your camp, drawn by light and color.', ['Toss your sword away', 280], ['Light your lantern', 210], ['Use the Ring of Light', 178, 'has:' + RINGL]));
def(61, fight([['Angelic Executioner', 15]], [[2, 6, yu(3)], [7, 12, fo(3)]], {flee:{to:301}, win:243}));
def(62, ch('Which item will you use?', ['The four leaf clover', 65, 'has:' + CLOVER], ['The little girl\u2019s teardrop', 7, 'has:' + TEAR], ['The gypsy\u2019s crystal ball', 242, 'has:' + BALL], ['You have none of these: trudge on', 84, ['!has:' + CLOVER, '!has:' + TEAR, '!has:' + BALL, '!rul:r62=b']], ['You have none of these', DEATH('Lost in the mists, you never find the castle.'), ['!has:' + CLOVER, '!has:' + TEAR, '!has:' + BALL, 'rul:r62=b']]));
def(63, take('Take up to three jars', 3, ['jar of newts\u2019 eyes', 'jar of frogs\u2019 toes', 'jar of pickled dog\u2019s tongue', 'jar of fillet of fen snake', 'bottle of lizard legs', 'jar of red pepper', 'jar of parsley', 'jar of salt']), to(240));
def(64, ch('A four-way intersection.', ['North', 170], ['South', 107], ['East', 43], ['West', 179]));
def(65, to(84));
def(66, vig(1, 'the rest'), to(79));
def(67, ch('‘I have this thorn stuck through my paw.’', ['Climb down and help the lion', 173], ['Stay where you are', 167]));
def(68, ch('A Luck Charm for 20 Gold Pieces.', ['Decline and wander the fete', 140], ['Buy it', [gold(-20), to(225)], 'gold>=20']));
def(69, to(62));
def(70, ch('A four-way intersection.', ['North', 51], ['South', 64], ['East', 25], ['West', 4]));
def(71, DEATH('The demon\u2019s soup poisons you.'));
def(72, ch('A toll of four Gold Pieces at the bridge.', ['Pay', 11, 'gold>=4'], ['Ignore him and cross', 230]));
def(73, ch('A dim room; a dark archway beyond.', ['Back to the hallway and upstairs', 103], ['Cross to the archway', 111]));
def(74, to(152));
def(75, fight([['Second Gypsy', 12]], [[2, 5, yu(3)], [6, 12, fo(3)]], {person:true, win:14}));
def(76, fn('lose76'), to(132));
def(77, fn('cockfight'));
def(78, item(WRIST), to(222));
def(79, ch('The castle shifts whenever you look away.', ['March on, eyes fixed on the castle', 91], ['Use an item from your backpack', 62], ['Try something else', 138]));
def(80, to(309));
const DW81 = o => fight([['Dwarf', 9]], [[2, 5, yu(3)], [6, 12, fo(3)]], Object.assign({person:true, flee:{to:220}, win:238}, o || {}));
def(81, iff('f:dwarfSurprise', [unflag('dwarfSurprise'), DW81({firstMod:-2, note:'His surprise: 2 off your first roll.'})], [DW81()]));
def(82, iff('f:slew', [to(61)], [to(243)]));
def(83, drop('jar of salt'), to(100));
def(84, fight([['First Chonchon', 6], ['Second Chonchon', 6], ['Third Chonchon', 6]], [[2, 5, yu(2)], [6, 12, fo(3)]], {rounds:7, after:[to(283)], carry:'chon', win:253}));
def(85, ch('The Undine sinks back into the calmed pool.', ['Unstopper the bottle now', 216], ['Keep it', [item('stoppered bottle'), to(126)]]));
const STR = 'Potion of Strength';
def(86, fight([['First Assailant', 9], ['Second Assailant', 9], ['Third Assailant', 9]], [[2, 4, yu(6)], [5, 6, yu(3)], [7, 12, fo(3)]], {from:'assail', carry:'assail', winAt:'one', person:true, win:175}));
def(87, ch('‘Another drink might jog our memories.’', ['Buy another round (3 Gold Pieces)', [gold(-3), to(213)], 'gold>=3'], ['Try another group', 117]));
def(88, to(134));
def(89, to(100));
def(90, die('Jasper dismisses you: you have failed.'));
def(91, to(232));
def(92, ch('A hut on a ridge in the Mungo Hills.', ['Seek shelter in the hut', 146], ['Camp in the open', 296]));
def(93, ch('Another intersection.', ['North', 170], ['South', 107], ['East', 70], ['West', 121]));
def(94, DEATH('The snake\u2019s venom reaches your heart.'));
def(95, note('The blue potion restores 6 VIGOR (drink it from your Character Sheet); go back to the section you were reading.'), to(132));
def(96, fight([['Clockwork Automaton', 12]], [[2, 6, yu(3)], [7, 12, fo(3)]], {plusRound:1, rounds:6, after:[to(136)], note:'It is running down: +1 to your roll for each round already fought.', win:308}));
def(97, ch('They push the wine across and propose a toast.', ['Drink on with them', 171], ['Do not', 131]));
def(98, drop(ASHES), to(69));
def(99, fn('cockWin'), to(129));
def(100, ch('A one-eyed demon mask with a quartz lens.', ['Touch the mask', 32], ['Take out one of your items', 181], ['Leave through the dark archway', 288]));
def(101, ch('A circular room with a pool.', ['Back: the door with the copper plaque', 279], ['Back: the door with the bronze plaque', 300], ['Cross this room', 114]));
def(102, has('jade horn-shaped amulet', [to(40)], [to(306)]));
def(103, ch('The first floor landing.', ['Left', 27], ['Right', 284]));
def(104, drop(CLOVER), flag('leftClover'), to(288));
def(105, gold(15, 'the robbers'), item(STR), note('The Potion of Strength: drink it at the start of a fight and each wound you inflict costs 4 VIGOR, for that fight.'), to(287));
def(106, roll('Lift the brass: one die', 1, [[1, 2, 270], [3, 6, 39]]));
def(107, ch('A junction of four passages.', ['North', 51], ['South', 64], ['East', 179], ['West', 121]));
def(108, to(23));
def(109, fight([['Cutpurse', 9]], [[2, 4, yu(3)], [5, 12, fo(3)]], {win:237}));
def(110, gold(-1), item(BRASS), to(124));
def(111, ch('You need a light.', ['Take down the pine torch', 120], ['Light your lantern', 241]));
def(112, fight([['Rauchwurm', 12]], [[2, 5, yu(3)], [6, 12, fo(3)]], {flee:{to:192}, win:231}));
def(113, ch('A woman bound over a red-hot plate.', ['Release her', 228], ['Do not', 187]));
def(114, ch('A watery being rises from the pool.', ['Draw your weapon', 33], ['Find another way to fight it', 142]));
def(115, ch('Strands of long black hair on a gnarled tree.', ['Open your backpack', 158], ['Go over to the tree', 34], ['Ignore it and walk on', 221]));
def(116, DEATH('The Undine drains your soul.'));
def(117, ch('Try elsewhere.', ['The adventurers', 176], ['The gypsies', 56], ['The innkeeper', 227], ['Try stealing the horse brass', 190]));
def(118, to(12));
def(119, flag('cursed1'), note('Gayl\u2019s curse: 1 off all your combat rolls from now on.'), item(BALL), to(208));
def(120, ch('Luther Faze, chained to the wall.', ['Free him', 307], ['Leave him chained', 277]));
def(121, ch('A crossroads of force-field walls.', ['North', 170], ['South', 107], ['East', 43], ['West', 4]));
def(122, fight([['Slank', 12]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:80}));
def(123, iff('f:cobraBit', [to(250)], [to(304)]));
def(124, ch('A fete beyond the south gate: a cock fight.', ['Place a bet', 77], ['Pass by', 129]));
def(125, ch('How to get through the ice?', ['Heat the knife with your lantern', 20], ['Use the jar of salt', 83, 'has:jar of salt']));
def(126, ch('Where now?', ['The door to your left', 240], ['The door with the copper plaque', 279], ['The door with the bronze plaque', 300]));
def(127, to(251));
def(128, fight([['First Robber', 9], ['Second Robber', 9], ['Third Robber', 9], ['Fourth Robber', 9]], [[2, 4, yu(6)], [5, 6, yu(3)], [7, 12, fo(3)]], {from:'robbers', carry:'robbers', winAt:'one', person:true, flee:{to:219}, win:59}));
def(129, ch('A conjuror in a violet robe sells charms.', ['Pass by', 140], ['Buy a charm', 68]));
def(130, ch('You are almost sure which way.', ['North', 271], ['South', 64], ['East', 179], ['West', 121]));
const DAZZ = 'Potion of Dazzling Speed', JADE = 'jade horn-shaped amulet', ROPE6 = 'rope';
def(131, ch('You decline more wine.', ['Chat to the innkeeper', 227], ['Try pilfering the horse brass', 190]));
def(132, ch('A Mountain Lion faces you between two hills.', ['Draw your sword and fight it', 22], ['Climb the cliff out of reach', 67], ['Wait to see what it does', 229]));
def(133, to(27));
def(134, ch('Beside the other door.', ['Open it', 264], ['Continue along the corridor', 135]));
def(135, ch('A fire-blackened door with a pewter handle.', ['Examine the room beyond', 48], ['Carry on', 192]));
def(136, to(308));
def(137, has(ASHES, [drop(ASHES), to(309)], [to(122)]));
def(138, ch('Another way to the castle?', ['An indirect route, to one side of it', 55], ['Close your eyes and head on blindly', 9], ['Use an item from your backpack', 62]));
def(139, drop('jar of newts\u2019 eyes'), to(288));
def(140, roll('A fat man bumps into you: one die', 1, [[1, 3, 193], [4, 6, 109]]));
def(141, gold(16, 'the toll collector'), item(DAZZ), take('Take the amulet?', 1, [JADE]), note('The Potion of Dazzling Speed: drink it at the start of a fight for +1 to your rolls in that fight.'), to(6));
def(142, ch('What will you use against the Undine?', ['The Ring of Light', 266, 'has:' + RINGL], ['The Potion of Dazzling Speed', 305, 'has:' + DAZZ], ['Your lantern', 85, 'has:' + LANTERN], ['None of these: fight', 33]));
def(143, fight([['Toll Collector', 12]], [[2, 7, yu(3)], [8, 12, fo(3)]], {person:true, win:141}));
def(144, ch('A shrine: an urn haloed in silver light.', ['Stay', 82], ['Flee on towards the hills', 301]));
def(145, item(BRASS), to(273));
def(146, ch('A drunken man in red and black offers wine.', ['Accept', 285], ['Leave and camp outside', 296]));
def(147, ch('Three doors with plaques.', ['The copper plaque', 279], ['The bronze plaque', 300], ['The lead plaque', 101], ['Take an item from your backpack', 200]));
def(148, fn('newSword'), to(72));
def(149, fight([['Ogre', 12]], [[2, 6, yu(4)], [7, 12, fo(3)]], {win:281}));
def(150, to(277));
def(151, item(RINGL), to(132));
def(152, item(FRAG), to(269));
def(153, ch('The hall of mirrors: four passages.', ['North', 170], ['South', 107], ['East', 43], ['West', 4]));
def(154, to(12));
def(155, ch('‘Pay us five Gold Pieces and we\u2019ll take you there.’', ['Agree and go with them', [gold(-5), to(286)], 'gold>=5'], ['Ask about a crystal ball as well', 224], ['Refuse: talk to the innkeeper', 227], ['Refuse: steal the horse brass', 190]));
def(156, ch('A man with a jeweled eyepatch in the pit.', ['Lower the rope to him', 302, 'has:' + ROPE6], ['Leave and head along the corridor', 2]));
def(157, ch('‘Maybe we\u2019d know better with another drink.’', ['Buy more drinks (3 Gold Pieces)', [gold(-3), to(213)], 'gold>=3'], ['Take your leave', 117]));
def(158, fn('mistTake'), ch('The items for the demon have gone!', ['Go back and tell Jasper', 90], ['Walk on', 30]));
def(159, to(126));
def(160, drop(TEAR), flag('leftTear'), to(288));
def(161, fight([['Bruno the Innkeeper', 9], ['Olaf the Blacksmith', 12], ['Torrick the Ruffian', 9], ['Jared the Tailor', 6]], [[2, 2, yu(12)], [3, 4, yu(6)], [5, 6, yu(3)], [7, 12, fo(3)]], {from:'inn161', carry:'inn161', winAt:'one', person:true, flee:{to:37, hurt:12}, win:57}));
def(162, fight([['First Gypsy', 12]], [[2, 6, yu(3)], [7, 12, fo(3)]], {person:true, win:75}));
def(163, normal('vig', -1), ch('You have lost a point of normal VIGOR.', ['Open the larder', 63], ['Go through to the next room', 240]));
def(164, ch('The inn the next morning.', ['Question the innkeeper', 227], ['Try to steal the horse brass', 190]));
def(165, DEATH('The Cobra strikes.'));
def(166, note('‘My first is equality, my last is inferiority, and my whole is superiority.’'), to(196));
def(167, to(24));
def(168, ch('A crypt with a massive sarcophagus.', ['Investigate the sarcophagus', 203], ['Cross to the archway', 234], ['Return to the passage', 44]));
def(169, flag('luther'), ch('Luther fits the arrow and restrings your bow.', ['You have the ashes of a saint', 275, 'has:' + ASHES], ['You do not', 88, '!has:' + ASHES]));
def(170, ch('Four identical passages.', ['North', 51], ['South', 64], ['East', 179], ['West', 249]));
def(171, fn('loseGold'), to(164));
def(172, fight([['Slank', 24]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:137}));
def(173, to(24));
def(174, fn('loseSword'), to(152));
def(175, fight([['First Adventurer', 9], ['Second Adventurer', 9], ['Third Adventurer', 9]], [[2, 4, yu(3)], [5, 12, fo(3)]], {from:'assail', person:true, flee:{to:287}, win:105}));
const ARROWS = 'eight crimson-fletched arrows', FLOWERS = 'vase of fresh flowers';
def(176, gold(-4), ch('‘You\u2019re the one who got the Faze contract.’', ['Ask about a crystal ball', 278], ['Mention a four leaf clover', 155]));
def(177, ch('‘Will you hold the rod while I fetch a net?’', ['Hold the rod', 151], ['Decline and go on', 132]));
def(178, to(66));
def(179, ch('Lost in the mirrored passages.', ['North', 170], ['South', 107], ['East', 43], ['West', 4]));
def(180, note('Luther Faze explains: the clover keeps Slank off, the tear in his left eye blinds him.'), iff(['has:' + FRAG, 'has:' + HAIR], [to(169)], [to(10)]));
def(181, ch('Which item?', ['The four leaf clover', 104, 'has:' + CLOVER], ['The daughter\u2019s teardrop', 160, 'has:' + TEAR], ['A newt\u2019s eye', 139, 'has:jar of newts\u2019 eyes'], ['None: leave the room', 288]));
def(182, fn('wishVig'), to(126));
def(183, ch('A slimy green broth in the cauldron.', ['Drink it', 53], ['Go on into the next room', 240], ['Investigate the larder', 63]));
def(184, fight([['Uknor the Barbarian', 12], ['Jorkiss the Sly', 6], ['Crazy Nial', 9], ['Boso Headcut', 9]], [[2, 2, yu(12)], [3, 4, yu(9)], [5, 6, yu(6)], [7, 8, yu(3)], [9, 12, fo(3)]], {carry:'robbers', winAt:'one', person:true, flee:{to:219, hurt:12}, win:28}));
def(185, item(FRAG), to(269));
def(186, ch('The chest\u2019s hasp is a lidless eye.', ['Open the chest', 127], ['Leave it and go on', 251]));
def(187, to(147));
def(188, ch('Garl takes an axe from the cupboard.', ['Get away by the bedroom window', 76], ['Draw your sword and wait for him', 149]));
def(189, to(92));
def(190, roll('Reach for the horse brass: one die', 1, [[1, 2, 259], [3, 6, 110]]));
def(191, take('Take the flowers?', 1, [FLOWERS]), ch('The idol of Lurgai.', ['Carry on towards the Mungo Hills', 301], ['Place an offering of gold', 212, 'gold>=1'], ['Investigate further', 239]));
def(192, take('Pick up the arrows?', 1, [ARROWS]), to(153));
def(193, fn('cutpurse'), to(118));
def(194, drop(TEAR), ch('The walls\u2019 secretion stings your skin.', ['Use the ashes', 98, 'has:' + ASHES], ['Use the Salve of Healing', 267, 'has:' + SALVE], ['You have nothing more to try', DEATH('The hole digests you.'), ['!has:' + ASHES, '!has:' + SALVE]]));
def(195, unflag('cursed1'), full('the Sisters\u2019 remedies'), to(102));
def(196, ch('Your answer to the riddle?', ['Peerless', 133], ['Equal', 235], ['Superior', 235], ['Matchless', 235]));
def(197, ch('A nexus of mirrored passages.', ['North', 170], ['South', 107], ['East', 43], ['West', 130]));
def(198, fn('volley'));
def(199, ch('A tall man with an eyepatch, bleeding from his arm.', ['Talk to him', 166], ['Take an item from your backpack', 201]));
def(200, ch('Which item?', ['The crystal ball', 272, 'has:' + BALL], ['The three strange silver coins', 5, 'has:three strange silver coins'], ['Neither: open a door', 147]));
def(201, to(27));
def(202, DEATH('The steam of Dragonbreath Canyon engulfs you.'));
def(203, ch('The sarcophagus of a cruel prince.', ['Lift the lid', 19], ['Through the archway', 234], ['Back to the passage', 44]));
def(204, ch('Slank steps from the alcove.', ['Cast the teardrop into his eye', 303, 'has:' + TEAR], ['Fight him', 257]));
def(205, iff('has:sword|has:new sword', [to(72)], [to(148)]));
def(206, DEATH('You are Slank\u2019s thrall forever.'));
def(207, to(113));
def(208, iff('has:' + BALL, [], [item(BALL)]), has(CLOVER, [to(273)], [to(256)]));
def(209, to(227));
def(210, DEATH('The Marshons crush you.'));
def(211, take('Take one of them?', 1, ['poleaxe', RUG]), to(276));
def(212, gold(-1), ch('No response from Lurgai.', ['Carry on towards the hills', 301], ['Look around for a while', 239]));
def(213, to(117));
def(214, ch('The portcullis traps you.', ['Drink the Potion of Strength and escape', [drop(STR), to(251)], 'has:' + STR], ['You are trapped', DEATH('Trapped, you wait for a lingering death.'), '!has:' + STR]));
def(215, normal('agi', 1), to(126));
def(216, ch('Rashid al-Adir grants a boon.', ['Skill', 215], ['Stamina', 182], ['Knowledge', 159]));
def(217, ch('A crystal ball off the path, like yours.', ['Go over to examine it', 262], ['Check your own is still in your backpack', 158], ['Walk on', 115]));
def(218, DEATH('The cold kills you.'));
def(219, to(92));
def(220, to(147));
const WATCH = 'Dwarf\u2019s watch', POUCH = 'catskin pouch', COINS = 'three strange silver coins', SKULLRING = 'cornelian skull ring', ENCH = 'enchanted ruby-hilted sword';
def(221, to(60));
def(222, to(242));
def(223, to(195));
def(224, to(286));
def(225, item(CHARM), flag('charm', 3), note('The Luck Charm: three times, instead of rolling, take the result you want (choose before you roll).'), to(140));
def(226, to(304));
def(227, item(CLOVER), to(124));
def(228, item(POUCH, COINS), fn('pouch'), to(187));
def(229, to(173));
def(230, ch('‘The fine is seven Gold Pieces.’', ['Pay the fine', 13, 'gold>=7'], ['Fight', 143]));
def(231, item(ENCH), note('The enchanted sword: every hit you make costs your foe 4 VIGOR instead of 3.'), to(192));
def(232, ch('The walls close in and suck at your legs.', ['The ashes of a saint', 98, 'has:' + ASHES], ['The Salve of Healing', 267, 'has:' + SALVE], ['The girl\u2019s teardrop', 194, 'has:' + TEAR], ['You have none of these', DEATH('The hole digests you.'), ['!has:' + ASHES, '!has:' + SALVE, '!has:' + TEAR]]));
def(234, to(147));
def(235, DEATH('Slank holds you prisoner forever.'));
def(236, to(144));
def(237, gold(17, 'the cutpurse\u2019s pouches'), take('Take the ring?', 1, [SKULLRING]), to(118));
def(238, take('Keep the watch?', 1, [WATCH]), to(220));
def(239, roll('Tracks of a religious community? One die', 1, [[1, 3, 260], [4, 6, 244]]));
def(240, ch('A long dining hall: a poleaxe over the hearth, a bearskin rug.', ['Go over to the hearth', 290], ['Carry on to the double doors', 276]));
def(241, to(103));
def(242, to(108));
def(243, item(ASHES), to(301));
def(244, to(144));
def(245, flag('bleed'), note('A spell of blood thinning: after any fight in which you are wounded, roll one die and lose that many VIGOR more.'), to(222));
def(246, gold(-3), ch('The farm workers become affable.', ['Ask about the crystal ball', 87], ['Ask about the four leaf clover', 157]));
def(247, fn('cockLose'), to(129));
def(248, to(251));
def(249, ch('A crossroads.', ['North', 170], ['South', 93], ['East', 43], ['West', 4]));
def(250, roll('Four dice: more than your VIGOR and the venom kills', 4, [], {k:'v250'}), fn('vig250'));
def(251, ch('A stone door on your left.', ['Try the door', 168], ['Pass by', 44]));
def(252, ch('A burly man fishing by a stream.', ['Greet him', 177], ['Pass by', 132]));
def(253, psi('The fourth Chonchon\u2019s spell', 3, 245));
def(254, item('sword'), to(113));
def(255, to(24));
def(256, ch('Back at the Four Leaf Clover.', ['Steal the horse brass', 106], ['Ask the innkeeper', 294]));
def(257, fight([['Slank', 24]], [[2, 8, yu(3)], [9, 12, fo(3)]], {win:137}));
def(258, flag('dwarfSurprise'), to(81));
def(259, item(BRASS), fight([['Bruno the Innkeeper', 9], ['Olaf the Blacksmith', 12], ['Torrick the Ruffian', 9], ['Jared the Tailor', 6]], [[2, 2, yu(12)], [3, 3, yu(9)], [4, 5, yu(6)], [6, 7, yu(3)], [8, 12, fo(3)]], {carry:'inn161', winAt:'one', person:true, win:161}));
def(260, to(301));
def(261, gold(3, 'the knight'), {t:'num', q:'How many Gold Pieces will you offer the armourer?', k:'bribe', min:0, max:'gold', btn:'Offer them'}, fn('bribe'), to(49));
def(262, to(115));
def(263, psi('Gayl\u2019s curse', 21, 119));
def(264, ch('A demonic face glows in the dark beyond an archway.', ['Go through the archway', 298], ['Continue along the passage', 251]));
def(265, fn('knifeBreak'), to(288));
def(233, to(195));
const CHON = [[2, 5, yu(2)], [6, 12, fo(3)]];
def(266, vig(-3, 'the Undine\u2019s fist'), to(33));
def(267, drop(SALVE), fn('salveGone'), to(69));
def(268, roll('Six dice: your VIGOR or less', 6, [], {k:'v268'}), fn('vig268'));
def(269, vig(2, 'a couple of days\u2019 rest'), to(47));
def(270, item(BRASS), fight([['Bruno the Innkeeper', 9], ['Anvil the Wrestler', 15]], [[2, 3, yu(6)], [4, 5, yu(3)], [6, 12, fo(3)]], {carry:'inn270', winAt:'one', person:true, win:54}));
def(271, to(299));
def(272, to(147));
def(273, ch('Only a fragment of a chivalrous knight\u2019s armor remains.', ['Go to the joust tomorrow', 36], ['Visit Hrothgar the scholar\u2019s armor collection', 152]));
def(274, roll('One arrow at the fleeing leader: one die, 3 or more', 1, [[1, 2, 222], [3, 6, 78]]));
def(275, to(134));
def(276, has(RUG, [to(18)], [to(268)]));
def(277, to(103));
def(278, ch('‘An old hermit outside the town might have one. Five Gold Pieces to take you.’', ['Go with them now', [gold(-5), to(286)], 'gold>=5'], ['First ask about a four leaf clover', 42], ['Refuse: talk to the innkeeper', 227], ['Refuse: pilfer the horse brass', 190]));
def(279, DEATH('The Gorgon\u2019s gaze turns you to stone.'));
def(280, fn('loseSword'), to(66));
def(281, item(RINGL, 'blue potion'), gold(5, 'Garl\u2019s hoard'), note('The blue potion: drink it at any time out of a fight (from your Character Sheet).'), to(132));
def(282, to(257));
def(283, fight([['First Chonchon', 6], ['Second Chonchon', 6], ['Third Chonchon', 6]], CHON, {from:'chon', carry:'chon', rounds:2, after:[fight([['First Chonchon', 6], ['Second Chonchon', 6], ['Third Chonchon', 6]], CHON, {from:'chon', win:222})], win:274}));
def(284, ch('A low door.', ['Go through it', 199], ['Turn back and go the other way', 27]));
def(285, ch('Garl shows you to your room.', ['Go to sleep', 35], ['Sit up and keep watch', 188]));
def(286, fight([['First Adventurer', 12], ['Second Adventurer', 9], ['Third Adventurer', 9]], [[2, 3, yu(9)], [4, 5, yu(6)], [6, 7, yu(3)], [8, 12, fo(3)]], {carry:'assail', winAt:'one', person:true, win:86}));
def(287, ch('The gypsies are still at the inn.', ['Join them', 56], ['Talk to the innkeeper', 227], ['Try to steal the horse brass', 190]));
def(288, psi('A voice extols an eternity in Slank\u2019s service', 45, 206));
def(289, DEATH('You wait in the sarcophagus to join your subjects in death.'));
def(290, fight([['Bearskin Rug', 12]], [[2, 5, yu(3)], [6, 12, fo(3)]], {flee:{to:276}, win:211}));
def(291, fight([['Emaj Dogbreath', 9], ['Ipcoll the Sour', 9], ['Uknor the Barbarian', 12], ['Boso Headcut', 9]], [[2, 2, yu(12)], [3, 4, yu(9)], [5, 6, yu(6)], [7, 8, yu(3)], [9, 12, fo(3)]], {carry:'robbers', winAt:'one', person:true, flee:{to:219, hurt:12}, win:28}));
def(292, DEATH('Slank welcomes you as his castle\u2019s latest guest.'));
def(293, to(137));
def(294, item(CLOVER), to(273));
def(295, fight([['Ogre', 15]], [[2, 6, yu(4)], [7, 12, fo(3)]], {win:281}));
def(296, vig(1, 'a night\u2019s rest'), to(132));
def(297, note('Drink any potions now, before the fight (from the fight\u2019s first round).'), to(291));
def(298, fight([['Giant Cobra', 12]], [[2, 2, {go:'31'}], [3, 5, {you:3, flag:'cobraBit'}], [6, 12, fo(3)]], {carry:'cobra', flee:{to:251}, win:123}));
def(299, ch('A pit covered by a grating, and a coil of rope.', ['Take a closer look at the pit', [item(ROPE6), to(156)]], ['Walk across to the corridor', 2]));
def(300, ch('A smoky kitchen: a cauldron, a larder door, a rune-stamped door.', ['Look in the larder', 63], ['Inspect the cauldron', 183], ['Go through to the next room', 240]));
def(301, ch('Robbers attack a coach on the road ahead.', ['Rush to help the guard', 297], ['Pick off the robbers with your bow', 198, 'has:' + BOW], ['Avoid getting involved', 189]));
def(302, DEATH('‘Welcome to the Castle of Lost Souls.’'));
def(303, drop(TEAR), iff('f:luther', [to(293)], [to(172)]));
def(304, ch('A heavy chest the cobra guarded.', ['Open it', 214], ['Pull it out into the passage first', 186]));
def(305, drop(DAZZ), flag('dazzNext'), to(33));
def(306, item(HAIR), to(252));
def(307, ch('‘How about a game of pilliwinks?’', ['Accept', 292], ['Decline', 150]));
def(308, ch('Someone hides behind a curtain: two boots show.', ['Strike through the curtain', 26], ['Throw the curtain aside', 258], ['Run to the door at the end', 38]));
def(309, end('won', 'Slank is destroyed and the lost souls go free; you are Demonslayer.'));

const COMP = [BALL, CLOVER, TEAR, FRAG, ASHES, HAIR];
const hasSword = c => c.inv.includes('sword') || c.inv.includes(ENCH);
const FN = {
  /* 158, 30: the mists take the quest items, then return them */
  mistTake(c, st, H){ const L_ = c.inv.filter(x => COMP.includes(x)); c.sf.mist = L_; c.inv = c.inv.filter(x => !COMP.includes(x)); H.say(c, L_.length ? `Gone: ${L_.join(', ')}.` : 'You had none of the items yet.'); },
  stashBack(c, st, H){ const L_ = c.sf.mist || []; c.inv.push(...L_); delete c.sf.mist; if(L_.length) H.say(c, `You gather up: ${L_.join(', ')}.`); },
  /* dice against your VIGOR */
  vig53(c, st, H){ return [to(H.num(c.sf.v53) <= H.num(c.vig) ? 163 : 71)]; },
  vig250(c, st, H){ return [to(H.num(c.sf.v250) > H.num(c.vig) ? 94 : 226)]; },
  vig268(c, st, H){ return [to(H.num(c.sf.v268) <= H.num(c.vig) ? 29 : 218)]; },
  /* 76: one of the quest items left behind, and the money pouch */
  lose76(c, st, H){ c.gold = 0; H.say(c, 'You have lost your money pouch.'); const L_ = [HAIR, TEAR, ASHES, CLOVER, FRAG].filter(x => c.inv.includes(x)); if(!L_.length) return; return [ch('Which item did you leave behind?', ...L_.map(x => [x, [drop(x)]]))]; },
  /* 77, 99, 247: the cock fight */
  cockfight(c){ const m = Math.min(3, +c.gold || 0); if(m < 1) return [note('You have no money to wager.'), to(129)];
    return [{t:'num', q:`Your wager (up to ${m} Gold Pieces)`, k:'wager', min:1, max:m, btn:'Wager it'}, fn('cockPay'), ch('Which bird?', ['The proudly strutting bantam', 99], ['The larger bird with the tattered comb', 247])]; },
  cockPay(c, st, H){ const w = Math.max(1, Math.min(H.num(c.sf.wager), 3, H.num(c.gold))); c.sf.wager = w; c.gold = H.num(c.gold) - w; H.say(c, `You wager ${w} Gold Pieces.`); },
  cockWin(c, st, H){ const w = H.num(c.sf.wager); c.gold = H.num(c.gold) + 2 * w - 1; H.say(c, `You get back ${2 * w - 1} Gold Pieces.`); delete c.sf.wager; },
  cockLose(c){ delete c.sf.wager; },
  /* 33: the Undine saps your PSI */
  undine(c, st, H){ H.chg(c, 'psi', -1, {why:'the Undine'}); if(H.num(c.psi) <= 0) return [to(116)]; },
  /* 182: the genie's stamina */
  wishVig(c, st, H){ if(H.num(c.vig) < H.num(c.vigN)){ H.chg(c, 'vig', H.num(c.vigN) - H.num(c.vig), {why:'the genie'}); } else { c.vigN = H.num(c.vigN) + 1; c.vig = c.vigN; H.say(c, `Your normal VIGOR rises to ${c.vigN}.`); } },
  /* 193: the fat man */
  cutpurse(c, st, H){ if(c.inv.includes(CHARM)){ c.inv.splice(c.inv.indexOf(CHARM), 1); delete c.sf.charm; H.say(c, 'Your Luck Charm is gone.'); } else { c.gold = 0; H.say(c, 'Your money pouch has been stolen.'); } },
  /* 198: five arrows */
  volley(){ const r = () => roll('An arrow: one die, 3 or more hits', 1, [[1, 2, []], [3, 6, [fn('arrowHit')]]]); return [fn('volley0'), r(), r(), r(), r(), r(), fn('volleyEnd')]; },
  volley0(c){ c.sf.hits = 0; },
  arrowHit(c){ c.sf.hits = (+c.sf.hits || 0) + 1; },
  volleyEnd(c, st, H){ const h = H.num(c.sf.hits); H.say(c, `${h} of your five arrows hit.`); return [to(h >= 3 ? 233 : 184)]; },
  /* 148, 174, 280: swords */
  newSword(c, st, H){ if(hasSword(c)) return; if(H.num(c.gold) >= 15){ c.gold -= 15; c.inv.push('sword'); H.say(c, 'You buy a fine sword for 15 Gold Pieces.'); }
    else if(H.num(c.sf.salve) > 0){ c.sf.salve -= 1; if(!c.sf.salve) c.inv.splice(c.inv.indexOf(SALVE), 1); c.inv.push('sword'); H.say(c, 'The weaponsmith takes a dose of your Salve for the sword.'); }
    else H.say(c, 'You cannot pay for a sword: you go on with your dagger.'); },
  loseSword(c, st, H){ const i = c.inv.indexOf('sword'); if(i >= 0) c.inv.splice(i, 1); H.say(c, 'Your sword is gone: with your dagger, 1 off every combat roll.'); if(H.num(c.gold) >= 15 && st.buy !== false) return [ch('Buy another sword for fifteen Gold Pieces?', ['Buy one', [gold(-15), item('sword')]], ['Fight on with your dagger', []])]; },
  knifeBreak(c, st, H){ const i = c.inv.indexOf('dagger'); if(i >= 0) c.inv.splice(i, 1); H.say(c, hasSword(c) ? 'Your knife breaks.' : 'Your knife breaks: with no weapon, your wounds cost only 2 VIGOR.'); },
  loseGold(c, st, H){ H.say(c, 'All your money is gone.'); c.gold = 0; },
  salveGone(c){ c.sf.salve = 0; },
  /* 228: the catskin pouch */
  pouch(c, st, H){ c.psiN = H.num(c.psiN) + 2; c.psi = H.num(c.psi) + 2; H.say(c, `The catskin pouch: PSI ${c.psi} while you wear it.`); },
  /* 261, 49: the bribe */
  bribe(c, st, H){ const n = Math.max(0, Math.min(H.num(c.sf.bribe), H.num(c.gold))); c.gold = H.num(c.gold) - n; if(n >= 3) c.sf.bribe3 = true; H.say(c, `You offer the armourer ${n} Gold Pieces.`); }
};
const book = {id:'gd:6', sys:'gd', title:'Castle of Lost Souls', series:'Golden Dragon', start:'1', S, fn:FN,
  startLine:'Lynton, with Elvira\u2019s tear in a phial and five more things to find.',
  kit:['sword', LANTERN, 'tinderbox', 'dagger', 'bow and seven arrows', TEAR], gold:30,
  pregens:[{name:'Lucas Starkiller', vig:28, agi:8, psi:7}, {name:'Sir Bergan the Bold', vig:31, agi:6, psi:6}, {name:'Lady Angela Centuri', vig:27, agi:7, psi:8}, {name:'Li Chun the Black Dragon', vig:29, agi:8, psi:6}],
  test(c, t){ return undefined; },
  /* a dagger: 1 off; Gayl's curse: 1 off; Dazzling Speed against the Undine: 1 on */
  smod(c){ const st = c.g && c.g.q[0]; let m = 0; if(!hasSword(c) && c.inv.includes('dagger')) m -= 1; if(c.sf.cursed1) m -= 1; if(c.sf.dazzNext && st && st.t === 'fight' && st.foes[0].n === 'Undine') m += 1; return m; },
  foeDmg(c, st, f, n){ if(n !== 3) return n; if(f.str || (hasSword(c) && c.inv.includes(ENCH))) return 4; if(!hasSword(c) && !c.inv.includes('dagger')) return 2; return n; },
  afterFight(c, st, f){ return c.sf.bleed && f.hurt ? [roll('Your thinned blood: one die from your VIGOR', 1, [], {hurt:1, why:'the bleeding'})] : []; },
  passWhy:'you use the Luck Charm',
  acts(c, where, st, f){ const L_ = [], ch_ = +c.sf.charm || 0;
    if(where === 'fight' && f && !f.rnd){ if(c.inv.includes(STR) && !f.str) L_.push({id:'str', label:'Drink the Potion of Strength', hint:'4 VIGOR for each wound you inflict, this fight'}); if(c.inv.includes(DAZZ) && !f.plus) L_.push({id:'dazz', label:'Drink the Potion of Dazzling Speed', hint:'+1 to your rolls, this fight'}); }
    if(ch_ > 0 && c.inv.includes(CHARM)){ if(where === 'fight') L_.push({id:'charm', label:`Use the Luck Charm (${ch_} left)`, hint:'take a 12 for this round instead of rolling'}); if(where === 'test') L_.push({id:'charm', label:`Use the Luck Charm (${ch_} left)`, hint:'succeed without rolling'});
      if(where === 'roll' && st && (st.tbl || []).length) st.tbl.forEach((r, i) => L_.push({id:'charm' + i, label:`Luck Charm: take ${r[0] === r[1] ? r[0] : r[0] + ' to ' + r[1]}`, hint:`${ch_} left`})); }
    return L_; },
  act(c, where, id, st, f, H){
    if(id === 'str'){ c.inv.splice(c.inv.indexOf(STR), 1); f.str = true; H.say(c, 'You drink the Potion of Strength.'); return; }
    if(id === 'dazz'){ c.inv.splice(c.inv.indexOf(DAZZ), 1); f.plus = 1; H.say(c, 'You drink the Potion of Dazzling Speed.'); return; }
    if(id.startsWith('charm')){ c.sf.charm = (+c.sf.charm || 0) - 1; if(c.sf.charm <= 0){ c.inv.splice(c.inv.indexOf(CHARM), 1); } H.say(c, 'You use the Luck Charm.');
      if(where === 'fight') return {roll:12}; if(where === 'test') return 'pass'; if(where === 'roll'){ const r = st.tbl[+id.slice(5)]; return {set:r[0]}; } } },
  uses:[{label:'Apply the Salve of Healing (+4 VIGOR)', ok:c => (+c.sf.salve || 0) > 0 && +c.vig < +c.vigN && c.inv.includes(SALVE), drop:false, run:(c, H) => { c.sf.salve -= 1; if(c.sf.salve <= 0) c.inv.splice(c.inv.indexOf(SALVE), 1); H.chg(c, 'vig', 4, {why:'the Salve of Healing'}); }},
    {item:'blue potion', label:'Drink the blue potion', run:(c, H) => H.chg(c, 'vig', 6, {why:'the blue potion'})}],
  rulings:[{k:'r62', q:'At 62, what if you have none of the clover, the teardrop or the crystal ball?', why:'Sections 9, 55 and 69 send you to 62 with no other way on, and 62 lists only those three items. The clover and the tear both lead to 84.', a:'Trudge on to 84', b:'You are lost in the mists: the adventure ends'}],
  simPool:[BALL, CLOVER, FRAG, ASHES, HAIR, BRASS, WRIST, RUG, STR, DAZZ, JADE, ROPE6, RINGL, CHARM, COINS, SALVE, ENCH, 'jar of salt', 'jar of newts\u2019 eyes', 'blue potion'],
  pdfPage(sec, np){ const n = PG[String(sec)] || 10; return Math.min(np || 999, n); }
};
window.BOOKS.gd6 = book;
})();
